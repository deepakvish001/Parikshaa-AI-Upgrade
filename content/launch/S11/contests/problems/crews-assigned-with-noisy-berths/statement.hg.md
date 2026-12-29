`m` cabins `1` se `m` tak numbered hain, aur `n ≤ m` crews aate hain. **Aise plans gino jinme theek `t` crews sleepless hon, modulo `998244353`.**

- Plan har crew ko ek cabin deta hai, aur do crews ek cabin share nahi karte.
- Crew `i` cabin `x[i]` aur `y[i]` me so nahi sakta (agar `x[i] = y[i]`, to wo bas ek hi shor wala cabin hai).
- **Har cabin zyada se zyada do crews ke liye shor wala hai.**
- Kisi plan me crew **sleepless** hai agar use apne hi shor wale cabins me se ek mile.

Function `countPlans(m, x, y, t)` likho (Python aur C me: `count_plans`) jo ye number lautaye.
