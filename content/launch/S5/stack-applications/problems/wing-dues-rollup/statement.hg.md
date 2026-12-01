Pune ke boys hostel me Holi party ke liye paise jama ho rahe hain. Hostel secretary Vikram person 1 hai. Har doosre student ka theek ek senior hai, aur kisi se bhi seniors ke peeche chalte jaao to hamesha Vikram tak pahunchte ho. Student `i` ne khud `d_i` rupaye jama kiye hain.

Paise aise gine jaate hain. Student apne juniors ko **ek-ek karke, unke numbers ke badhte order me** report karne ko kehta hai, aur agle junior se tabhi kehta hai jab abhi wala junior report kar chuka ho. Student tabhi report karta hai jab uske **saare** juniors use report kar chuke hon, aur wo apna **total** report karta hai: apne `d_i` plus uske juniors ke report kiye totals. Jiske koi juniors nahi wo turant report karta hai, sirf apne `d_i` ke saath. Vikram sab shuru karta hai aur sabse aakhir me report karta hai.

**Har report ko us order me print karo jisme wo hoti hai: student ka number aur uska total.**

Ek function `reportOrder(n, kids, dues, par)` likho (Python aur C me: `report_order`), jahan `kids[v]` `v` ke juniors ki badhte order me list hai. Seniors ki chain `4 · 10^4` students lambi ho sakti hai, isliye **recursion ki jagah apna stack use karo**. Total `4 · 10^10` jitna bada ho sakta hai, isliye 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
