Find the smallest number of visitors that gives the wanted power, and how many days that takes.

Today a share $p$ orders. The hoped-for relative change is `lift`, so the new rate is $q = p \cdot (1 + \text{lift})$ (negative `lift` is a feared drop). A share $w$ of the $N$ visitors sees the new page, $(1-w)$ the old. The **gap** (new rate minus old) is normal:

- if nothing changes: centre 0, sd $s_0 = \sqrt{m(1-m)\left(\frac{1}{(1-w)N} + \frac{1}{wN}\right)}$ with $m = (1-w)p + wq$;
- if the change is real: centre $q - p$, sd $s_1 = \sqrt{\frac{p(1-p)}{(1-w)N} + \frac{q(1-q)}{wN}}$.

A change is announced when the gap is farther from 0 than a **limit**, set so a no-change page is announced with chance `alpha`, both sides together. When the change is real, the gap must pass the limit **on the real side** with chance at least `power`.

**Find the smallest such $N$ (real) and write `trial_days(p, lift, w, alpha, power, visitors)`.** Round $(1-w)N$ and $wN$ up separately to whole visitors.

**Return the old page's visitors, the new page's, and the whole days needed** with `visitors` per day.

`statistics.NormalDist().inv_cdf(c)` gives the standard normal point with chance `c` below it.
