**`1` se `q` tak har `i` ke liye batao ki sirf order `i` chhodne par ant me `n` wells ke paani ki kul unchai kitni hai.** Well `i` shuru me `h[i]` metre par hai. `q` orders `(k, l, r, b)` ek ke baad ek chalte hain:

- `k = 1`, **fill**: `l` se `r` tak jo well `b` metre se neeche hai wo theek `b` tak bharta hai. Baaki waise hi.
- `k = 2`, **drain**: `l` se `r` tak jo well `b` metre se upar hai wo theek `b` tak khaali hota hai. Baaki waise hi.

`q` cases independent hain: har ek phir heights `h` se shuru hota hai aur baaki orders usi sequence me chalte hain.

`totalsWithoutOne(h, orders)` likho (Python aur C me: `totals_without_one`) jo `q` totals lautaye.
