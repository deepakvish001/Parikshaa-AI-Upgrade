Ek marsh integer coordinates wale spots ka bahut bada grid hai. `n` bittern bol rahe hain. Bird `i` `(x, y)` par khada hai aur uski awaaz `d` hai: wo spot `(p, q)` par tab sunai deta hai jab `|p - x| + |q - y| ≤ d`.

Ek warden recording karna chahta hai. Spot **achha** hai agar wahan kam se kam `n - 1` birds sunai dete hain, yaani zyada se zyada ek bird missing ho.

**Achhe spots gino.** Grid ka koi border nahi hai, aur bird ka apna spot bhi baaki spots jaisa gina jaata hai.

Function `countSpots(n, x, y, d)` likho (Python aur C me: `count_spots`). Jawab 2^53 se bada ho sakta hai.
