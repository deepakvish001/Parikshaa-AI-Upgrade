Un grid spots ko gino jahan `n` birds me se zyada se zyada ek sunai nahi deta.

- Grid integer coordinates wala hai aur uska koi border nahi.
- Bird `i` (ek bittern) `(x, y)` par khada hai aur uski awaaz `d` hai. Wo spot `(p, q)` par tab sunai deta hai jab `|p - x| + |q - y| ≤ d`.
- Spot **achha** hai agar wahan kam se kam `n - 1` birds sunai dete hain.

Bird ka apna spot bhi baaki spots jaisa gina jaata hai.

Function `countSpots(n, x, y, d)` likho (Python aur C me: `count_spots`). **Achhe spots ki ginti return karo.** Jawab 2^53 se bada ho sakta hai.
