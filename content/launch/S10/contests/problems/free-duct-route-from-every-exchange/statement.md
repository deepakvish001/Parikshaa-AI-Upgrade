A telecom company serves `n` villages joined by `n - 1` roads that form a tree. Road `i` joins villages `u` and `v`, and laying one cable along it costs `w` rupees. The company will build its exchange in one village `r`. Every other village needs its own connection to the exchange along the only path, and one cable carries at most `K` connections. So a road used by `s` villages needs `s / K` cables, rounded up.

The government offers old ducts for free: the company may choose **one path that starts at the exchange**, never visiting a village twice, and pays nothing for any cable on the roads of that path. The path may be empty.

**For every village r, find the smallest total cost if the exchange is in r.**

Write the function `exchangeCosts(n, K, roads)` (in Python and C: `exchange_costs`) that returns the `n` costs for `r = 1, 2, ..., n`.
