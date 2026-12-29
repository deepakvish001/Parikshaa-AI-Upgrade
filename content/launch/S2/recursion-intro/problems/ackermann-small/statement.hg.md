Tumhe `m n` ke `t` pairs milte hain. Har ek ke liye Ackermann function `A(m, n)` nikaalo, jahan `m` aur `n` whole numbers hain. Ye teen rules se bana hai:

- `A(0, n) = n + 1`;
- `A(m, 0) = A(m − 1, 1)` jab `m ≥ 1`;
- `A(m, n) = A(m − 1, A(m, n − 1))` jab `m ≥ 1` aur `n ≥ 1`.

Tumhe `t` pairs `m n` milte hain. **Har pair ke liye `A(m, n)` print karo.**

Ise ek recursive function `ackermann(m, n)` se likho jo teeno niyam theek waise hi follow kare.

Har test me `m ≤ 3` aur `A(m, n) ≤ 1000` hai, to call stack zyada se zyada lagbhag 1000 frames gehra hai. Ek test ke saare jawab milakar zyada se zyada 1500 hain.
