Ek purana printing press dhatu ke tukdon se numbers set karta hai. Uske dabbe me digit `d` ke `stock[d]` tukde hain, `d` 0 se 9 tak.

Press `1` se `N` tak ke serial numbers chhapta hai, ek baar me ek number. Har number bina leading zeros ke likha jaata hai. Number chhapne ke baad uske tukde dabbe me wapas aa jaate hain.

Koi number **set ho sakta hai** agar har digit `d` ke liye wo `d` ko zyada se zyada `stock[d]` baar use karta hai. **1 se N tak kitne numbers set ho sakte hain?** Jawab modulo `1000000007` print karo.

Function `countSettable(n, stock)` likho (Python aur C me: `count_settable`), jahan `n` string ke roop me likha `N` hai.
