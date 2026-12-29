**Print, for every workshop, the total number of coal sacks it received over all `q` days.**

`n` workshops start with no cart tracks; workshop `1` is at the coal jetty. Each day, in this order:

1. In the morning one pair of workshops `u`, `v` changes. If there is no track between them, one is **laid**. If there is one, it is **washed away**.
2. In the evening a boat brings coal. **Every workshop** that can reach the jetty over the tracks open now receives `c` sacks. Workshop `1` always receives them.

Write the function `coalSacks(n, q, u, v, c)`: day `i` changes the pair `u[i]`, `v[i]` and brings `c[i]` sacks. It returns the `n` totals.
