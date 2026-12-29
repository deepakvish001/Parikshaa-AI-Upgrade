There are `n` sub-stations along a road, one kilometre apart. Sub-station `i` has spare capacity `a[i]`. **Find the largest possible total worth of exactly `K` different backup links.**

- A link can join two different sub-stations `i < j` only if they are at most `D` km apart, that is `j - i ≤ D`.
- The **worth** of the link is `a[i] + a[j] - c × (j - i)`, where `c` is the cable cost per km.
- The worth can be negative.
- One sub-station may take part in many links.

Write the function `bestLinks(a, d, c, k)` (in Python and C: `best_links`) that returns the total.
