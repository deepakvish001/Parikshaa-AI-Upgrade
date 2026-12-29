`n` orders ek tay line me hain; order `i` me `m[i]` metre kapda hai aur uski slip par per metre `r[i]` rupaye ka rate hai. Orders **lots** me rangrez ke paas jaate hain. **Saare orders rangne ki sabse kam total rakam nikaalo.**

- Lot line ke padosi orders ka group hai, zyada se zyada `K` orders.
- Har order theek ek lot me jaata hai.
- Har lot ke liye rangrez fixed `F` rupaye leta hai, aur saath me poore lot ke **har metre** par us lot ke **pehle order** wala rate.
- Lot ki baaki slips ke rates ka koi matlab nahi.

Function `minDyeCost(n, K, F, m, r)` likho (Python aur C me: `min_dye_cost`) jo ye rakam lautaye.
