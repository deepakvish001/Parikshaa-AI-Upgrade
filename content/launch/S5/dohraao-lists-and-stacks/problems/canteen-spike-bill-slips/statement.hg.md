Bill amounts ka stack chalao jisme push, pop aur upar ke `k` ka total poochh sako.

`q` commands hain:

- `+ x`: `x` rupaye ki nayi slip upar jaati hai.
- `-`: upar wali slip nikalti hai. Khaali keel par kuch nahi hota.
- `? k`: **upar ki `k` slips ka total**; `k` se kam hon to sabka total, aur khaali ho to `0`.

**Har `?` ka jawab alag line par print karo.**

Jaise `+ 50`, `+ 20`, `+ 30` ke baad `? 2` ko slips 50, 20, 30, dikhti hain aur wo 20 + 30 = 50 deta hai. `-` ke baad `? 5` 50 + 20 = 70 deta hai. `+ 15` ke baad `? 2` me 20 aur 15: 35.

`pushSlip(x)`, `pullSlip()` aur `topTotal(k)` likho (Python aur C me: `push_slip`, `pull_slip`, `top_total`). 60000 commands ho sakti hain, aur sawaal har slip poochh sakta hai, to har function `O(1)` banao.

Total `6 · 10^13` tak ja sakta hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).
