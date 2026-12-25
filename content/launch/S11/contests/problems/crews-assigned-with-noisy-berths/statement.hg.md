Ek space station me `m` cabins hain, `1` se `m` tak numbered, aur `n ≤ m` crews aane wale hain. Har crew ko ek cabin milta hai, aur do crews ek cabin share nahi karte.

Engine ke shor ki wajah se crew `i` cabin `x[i]` aur `y[i]` me so nahi sakta (agar `x[i] = y[i]`, to wo bas ek hi shor wala cabin hai). Station aisa bana hai ki **har cabin zyada se zyada do crews ke liye shor wala hai**.

Plan batata hai ki har crew ko kaun sa cabin mila. Kisi plan me crew **sleepless** hai agar use apne hi shor wale cabins me se ek mile.

**Aise plans gino jinme theek `t` crews sleepless hon, modulo `998244353`.**

Function `countPlans(m, x, y, t)` likho (Python aur C me: `count_plans`) jo ye number lautaye.
