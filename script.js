
function checkFood() {

  let food = document.getElementById("foodInput").value; // 取得使用者輸入的食物名稱


  let healthyFoods = ["蘋果", "香蕉", "青菜", "花椰菜"]; // A級

  let goodFoods = ["雞蛋", "牛奶", "地瓜", "魚"]; // B級

  let normalFoods = ["白飯", "麵包", "玉米", "馬鈴薯"]; // C級

  let unhealthyFoods = ["炸雞", "薯條", "蛋糕"]; // D級

  let badFoods = ["汽水", "珍珠奶茶", "糖果"]; // E級

  let result = document.getElementById("result"); // 顯示結果的位置


  if (food == "") { // 如果使用者沒有輸入食物

    result.innerHTML = "請輸入食物名稱！"; // 顯示提醒文字

  }

  else if (healthyFoods.includes(food)) { // 食物A

    result.innerHTML = "A級：非常健康！<br>" + food; 

  }

  else if (goodFoods.includes(food)) { // 食物B

    result.innerHTML = "B級：健康食物！<br>" + food; 

  }

  else if (normalFoods.includes(food)) { // 食物C

    result.innerHTML = "C級：普通，適量食用！<br>" + food; 

  }

  else if (unhealthyFoods.includes(food)) { // 食物D級

    result.innerHTML = "D級：較不健康，適量食用！<br>" + food; 

  }

  else if (badFoods.includes(food)) { // 食物E

    result.innerHTML = "E級：不健康，減少食用！<br>" + food; 

  }

  else { 

    result.innerHTML = "查無此食物，請重新輸入！";
  }

}
