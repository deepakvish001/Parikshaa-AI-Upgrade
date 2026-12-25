A printing press has a round signboard with `n` ad panels. Panels `1, 2, ..., n` stand in a circle, so panel `n` is next to panel `1`.

A lit panel `i` earns `a[i]` rupees. The wiring allows any set of lit panels, but **never three neighbouring panels lit at once**. Going around the circle counts too: for example, panels `n`, `1` and `2` are three neighbours.

The advertisers change their rates `q` times. Change `j` sets the rate of panel `p[j]` to `w[j]`. The change stays for later.

**After every change, find the largest total the signboard can earn.**

Write the function `bestEarnings(n, a, p, w)` (in Python and C: `best_earnings`) that returns the `q` answers in order.
