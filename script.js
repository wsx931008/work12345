function calcBMI() {
  const h = parseFloat(document.getElementById("h").value) / 100;
  const w = parseFloat(document.getElementById("w").value);
  const res = document.getElementById("res");

  if (!h || !w || h <= 0 || w <= 0) {
    res.textContent = "請輸入有效的身高與體重";
    return;
  }

  const bmi = (w / (h * h)).toFixed(1);
  let status = "肥胖";
  if (bmi < 18.5) status = "體重過輕";
  else if (bmi < 24) status = "健康體位";
  else if (bmi < 27) status = "體重過重";

  res.textContent = `BMI：${bmi}（${status}）`;
}