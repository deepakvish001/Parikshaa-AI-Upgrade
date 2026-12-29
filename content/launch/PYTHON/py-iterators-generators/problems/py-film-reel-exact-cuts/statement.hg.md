Generator `reel` se bina koi frame gavaye frames lo. Har frame **sirf ek baar** milta hai, to jo frame khinch kar phenk diya wo gaya.

**Do functions likho.**

- `cut(reel, k)` agle `k` frames ki list return kare, reel khatam ho to kam. Ise **theek utne hi** frames khinchne hain jitne return karta hai, ek bhi zyada nahi.
- `seek(reel, x)` tab tak frames khinche jab tak `x` ke barabar frame na khinch le, phir `True` return kare. Reel pehle khatam ho to `False`.

Aas paas ka program ab tak khinche frames ginta hai aur usi reel par ye commands chalata hai:

- `cut k`: list me frames ki ginti, unka sum aur khinchi ginti print karta hai.
- `seek x`: `yes` ya `no`, aur khinchi ginti.
- `rest`: program khud bache saare frames leta hai, aur unki ginti aur khinchi ginti print karta hai.
