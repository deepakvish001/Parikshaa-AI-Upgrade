**Ek circle ki `n` seats me se `k` marshal seats ke valid sets gino, modulo `1000000007`.**

- Seats ke number `1` se `n` hain; seat `n` seat `1` ke bagal me hai.
- Theek `k` seats marshals ko milti hain.
- Circle par ek marshal se agle marshal ke beech ki seats ki ginti **kam se kam `a` aur zyada se zyada `b`** honi chahiye. Ye har paas-paas wale marshal jode par laagu hai.
- Agar marshal ek hi ho, to chakkar usi marshal se wapas usi seat tak jaata hai aur baaki `n − 1` seats paar karta hai.
- Marshals ek jaise hain, isliye sirf seats ka set maayne rakhta hai. Do sets alag hain agar koi seat ek me ho aur doosre me nahi.

Function `countPlans(n, k, a, b)` likho (Python aur C me: `count_plans`).
