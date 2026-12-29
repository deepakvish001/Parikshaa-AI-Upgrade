Height readings me pehli `k` tez chadhaiyan dhoondho, zaroorat se zyada kuch padhe bina. **Tez chadhai** do padosi readings `a`, `b` ka wo pair hai jisme `b - a > limit`.

**Do functions likho.**
- `pairs(readings)` ek generator hai. Ye `(first, second)`, phir `(second, third)`, aur aise hi yield karta hai. `itertools.pairwise` use mat karo.
- `first_climbs(readings, limit, k)` pehli `k` tez chadhaiyon ke pairs ki list return karta hai, jis order me mili. Agar kam hain to sab return karta hai.

`readings` ek hi baar padhi ja sakti hai. **Bina zaroorat koi reading nahi leni:** `k`-vi chadhai milte hi padhna band karo; `k = 0` ho to kuch mat padho.

Functions ke aas paas ka program ginta hai ki kitni readings li gayin.
