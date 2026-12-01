Search ka har round `[lo, hi]` ko aadha karta hai, aur har round check ko ek baar call karta hai. To time hai

**time = (probes ki ginti) × (1 check ka time) ≈ log2(hi - lo + 1) × check.**

| jawabon ki range | probes, lagbhag | O(n) check ke saath, n = 2 · 10^5 |
|---|---|---|
| 10^3 | 10 | 2 · 10^6 steps |
| 10^9 | 30 | 6 · 10^6 steps |
| 10^18 | 60 | 1.2 · 10^7 steps |

Jawabon ki range ka asar bahut kam hai: 10^18 ko bhi sirf 60 probes chahiye. Ise har jawab try karne se compare karo: x = 1, 2, 3, ... par scan (jawab) × check leta hai, jo worst case me 10^9 × 2 · 10^5 steps hai. Wo kabhi khatam nahi hoga.

To jawab par search ki cost lagbhag sirf check tay karta hai:

- ek **O(n) greedy check** deta hai **O(n log(range))**;
- agar input pehle **sort** karna hai, to search se pehle ek baar O(n log n) jodo. Check ke andar kabhi sort mat karo: wo ise O(n log n × log(range)) bana dega;
- n values par `min(a[i], x)` jodne ya `x / t[i]` ginne wala check O(n) hai;
- jo check khud sorted array par 2 pointers chalata hai wo O(n) hai, aur poora search phir se O(n log(range)).

Memory input plus O(1) hai, kyunki check sirf ginta hai.

**Ek jaldi sanity check.** Code karne se pehle guna karo: probes × n. Agar ye lagbhag 10^8 se neeche hai, to idea kaafi tez hai. n = 10^5 aur 10^18 tak ke jawabon ke saath ye 60 × 10^5 = 6 · 10^6 hai, jo kuch milliseconds me chalta hai.

Hal kiye udaharan 2 me tum probe count dekh sakte ho: N = 10^18 ke liye 60, 1.2 · 10^17 ke paas wale N ke liye 57, aur N = 0 ke liye 1, jahan `lo = hi = 0`.
