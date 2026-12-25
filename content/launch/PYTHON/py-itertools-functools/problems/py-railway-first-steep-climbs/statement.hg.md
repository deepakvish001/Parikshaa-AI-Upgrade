Ek survey trolley railway line par chalti hai aur zameen ki height batati hai, ek baar mein ek reading. **Tez chadhai** do padosi readings `a`, `b` ka wo pair hai jisme `b - a > limit`. Trolley se reading lene ka paisa lagta hai, isliye **bina zaroorat koi reading nahi leni**.

**Do functions likho.**
- `pairs(readings)` ek generator hai. Ye `(first, second)`, phir `(second, third)`, aur aise hi yield karta hai. `itertools.pairwise` use mat karo.
- `first_climbs(readings, limit, k)` pehli `k` tez chadhaiyon ke pairs ki list return karta hai, jis order mein mili. Agar kam hain to sab return karta hai.

`readings` ek hi baar padhi ja sakti hai. `k`-vi chadhai milte hi padhna band karo; `k = 0` ho to kuch mat padho.

Functions ke aas paas ka program ginta hai ki kitni readings li gayin.
