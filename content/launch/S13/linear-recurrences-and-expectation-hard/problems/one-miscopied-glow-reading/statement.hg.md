**Galat copy hui ek reading ki jagah aur uski sahi value batao.** `6k` readings `g[1], ..., g[6k]` hain, har ek `0` se `998244352` tak.

Sahi readings ek chhupe niyam par chalti hain: ek `r` hai, `1 ≤ r ≤ k`, aur weights `c1, ..., cr`, `cr ≠ 0`, aise ki har `n > r` ke liye

`g[n] = (c1 · g[n-1] + c2 · g[n-2] + ... + cr · g[n-r]) mod 998244353`.

`r` aur weights pata nahi; sirf `k` pata hai. **Zyada se zyada ek** reading `0` se `998244352` tak ke kisi doosre number se badli gayi hai.

`6k` readings ho to ek hi jawab mumkin hai. Agar readings pehle se aise niyam par hain, to kuch galat nahi.

`findMistake(k, readings)` likho (Python aur C me: `find_mistake`) jo jagah aur sahi value lautaye, aur kuch galat na ho to jagah `0`.
