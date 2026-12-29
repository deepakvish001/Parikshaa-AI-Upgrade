`n` jagah aur `k` letters wali rings kitne alag messages le ja sakti hain, modulo `1000000007`, gino.

- Ring me gole me `n` jagah hain; har ek me `k` letters me se ek, `0` se `k-1`.
- Ring kitni bhi jagah **ghoomi** hui ho sakti hai.
- Saare letters ek hi amount `c` se **shift** bhi ho sakte hain: letter `x`, `(x + c) mod k` ban jaata hai.
- Do rings me **ek hi message** hai agar ek ko ghuma kar, shift karke, ya dono karke doosri ban jaaye.
- Ring ko kabhi palta nahi jaata.

Function `ringCount(n, k)` likho (Python aur C me: `ring_count`). **Diye gaye `n` aur `k` ke liye alag messages ki ginti return karo.**
