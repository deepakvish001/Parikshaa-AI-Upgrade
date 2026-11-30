**C++:**

- `long long best = LLONG_MIN;` likho. `LLONG_MIN` `<climits>` se aata hai, jise `<bits/stdc++.h>` include karta hai. 10^9 tak ki 2 · 10^5 values ka `int` jod overflow hota hai.
- `max` ko dono taraf same type chahiye. `long long cur` ke saath `max(0, cur)` compile nahi hota. `max(0LL, cur)` likho.
- `ios::sync_with_stdio(false); cin.tie(nullptr);` se tez padho.

**Java:**

- `Long.MIN_VALUE` se shuru karo, aur har jod `long` me rakho. Numbers `Long.parseLong` se padho.
- `Math.max` sirf 2 values leta hai, to zyada ke liye chain karo. Swap ke bina product variant ko 3 choices chahiye: `Math.max(x, Math.max(hi * x, lo * x))`. Purana `hi` pehle save karo, kyunki `lo` ko bhi wo chahiye.
- `long cur` ke saath `Math.max(0, cur)` compile ho jaata hai, kyunki 0 `long` me badal jaata hai. Par wo khaali-block wala bug wapas le aata hai.
- `BufferedReader` aur `StringTokenizer` se padho, aur `StringBuilder` se print karo.

> **Note:** Dono bhashaon me `cur` pehle element se shuru hota hai, minimum se nahi. Sirf `best` minimum se shuru hota hai.
