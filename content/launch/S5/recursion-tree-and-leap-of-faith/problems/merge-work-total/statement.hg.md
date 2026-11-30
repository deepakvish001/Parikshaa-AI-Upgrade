Semester exams ke baad ek bade college ke exam cell ko answer sheets roll number ke kram me lagani hain. Cell ke head Mr. Raghavan `n` sheets ke dher ke liye ek hi tareeka use karte hain:

- **1** sheet ka dher pehle se sorted hai, aur uska kaam **0** units hai;
- bade dher ko do dheron me toda jaata hai, `⌊n / 2⌋` aur `⌈n / 2⌉` sheets (7 sheets ke liye: 3 aur 4), har dher ko isi tareeke se sort kiya jaata hai, aur phir dono sorted dheron ko ek me **merge** kiya jaata hai;
- `n` sheets ke dher me merge karne ka kaam `n` units hai: har sheet ek baar uthayi jaati hai.

To `n` sheets ka kaam hai

```text
work(1) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌈n / 2⌉)     for n ≥ 2
```

Jaise, `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`.

Tumhe `t` dher ke size milte hain. **Har `n` ke liye `work(n)` print karo.** `n = 1` ke liye jawab `0` hai.

`n` `10^17` jitna bada ho sakta hai (cell ab tak ke har exam ki sheets rakhta hai), to tum har dher par nahi ja sakte. Do functions likho:

- `workPair(m)` (Python aur C me: `work_pair`) **dono** `work(m)` aur `work(m + 1)` lautata hai, ek call `workPair(⌊m / 2⌋)` use karke;
- `mergeWork(n)` (Python aur C me: `merge_work`) `work(n)` lautata hai.

Jawab `5 · 10^18` paar kar sakte hain: 64-bit number lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
