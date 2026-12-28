A food app wants to try a new menu page. Today a share $p$ of visitors orders. The team hopes for a relative change `lift`, so the new page would have the rate $q = p \cdot (1 + \text{lift})$. A negative `lift` means a drop they fear.

Only a share $w$ of the visitors sees the new page. With $N$ visitors in all, $wN$ see the new page and $(1-w)N$ the old one. The **gap** is the measured order rate of the new page minus that of the old page. Over many trials it follows a bell curve (normal distribution):

- if the page changes nothing: centre 0, standard deviation $s_0 = \sqrt{m(1-m)\left(\frac{1}{(1-w)N} + \frac{1}{wN}\right)}$ with $m = (1-w)p + wq$
- if the change is real: centre $q - p$, standard deviation $s_1 = \sqrt{\frac{p(1-p)}{(1-w)N} + \frac{q(1-q)}{wN}}$

The team announces a change when the gap is farther from 0 than a **limit**. The limit is set so that a page that changes nothing is announced with chance `alpha`, both sides together. When the change is real, the gap must pass the limit **on the side of the real change** with chance at least `power`.

**Work out the smallest such $N$ (a real number) and write `trial_days(p, lift, w, alpha, power, visitors)`.** Round $(1-w)N$ and $wN$ up, each on its own, to whole visitors. Return the visitors of the old page, those of the new page, and the number of whole days needed when `visitors` people come each day.

Python's `statistics.NormalDist().inv_cdf(c)` gives the point that a standard bell curve (centre 0, standard deviation 1) stays below with chance `c`.
