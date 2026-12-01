Sunrise Cricket Club season ke liye ek cash book rakhta hai. Har entry rupees me ek amount hai: **positive** entry matlab paisa aaya (fees, prize money), aur **negative** entry matlab paisa gaya (naye balls, bus ka kiraya). Koi entry 0 bhi ho sakti hai.

Season ke end me treasurer ek hi sawaal poochhta hai: **saari `n` entries ka total kya hai?**

Isse ek recursive function se likho, bina loop ke:

- `sumFrom(a, i)` `a[i] + a[i + 1] + ... + a[n - 1]` lautata hai, yaani index `i` se shuru hone wale hisse ka total.
- Base case `i == n` hai: kuch nahi bacha, to total 0 hai.
- Recursive case me `sumFrom(a, i)` = `a[i] + sumFrom(a, i + 1)`.
- Array ko index ke saath **reference se** bhejo (C++ me `const vector<long long>&`), har baar nayi chhoti copy kabhi nahi.

Jawab `sumFrom(a, 0)` hai. Total `5 · 10^12` tak ho sakta hai, isliye 64-bit numbers lo (C++ me `long long`, Java me `long`).

Recursion zyada se zyada 5001 calls gehri jaati hai.
