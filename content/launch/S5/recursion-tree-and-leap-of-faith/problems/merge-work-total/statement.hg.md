**1** sheet wale dher ki cost **0** hai. `n` sheets wala dher `⌊n / 2⌋` aur `⌈n / 2⌉` me toot-ta hai (7 se 3 aur 4), har ek isi tarah sort hota hai, aur unhe **merge** karne me `n` lagta hai:

```text
work(1) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌈n / 2⌉)     for n ≥ 2
```

Jaise `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`.

**`t` dheron ke size `n` me se har ek ke liye `work(n)` print karo** (`n = 1` par `0`). `n` `10^17` ho sakta hai, isliye har dher par nahi ja sakte. Likho:

- `workPair(m)` (Python aur C me: `work_pair`), jo ek call `workPair(⌊m / 2⌋)` se `work(m)` aur `work(m + 1)` **dono** lautaaye;
- `mergeWork(n)` (Python aur C me: `merge_work`), jo `work(n)` lautaaye.

Jawab `5 · 10^18` paar kar sakte hain: 64-bit number use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
