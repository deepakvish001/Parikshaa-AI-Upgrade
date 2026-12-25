A small newspaper has `n` advertisements waiting in a fixed order. Advertisement `i` belongs to shop `a[i]`.

The editor cuts the list into editions. Every edition takes a group of neighbouring advertisements, and every advertisement goes into exactly one edition. A shop is **happy in an edition** if **exactly two** of its advertisements are in that edition. The newspaper gets one bonus point for every such (edition, shop) pair.

**Find the largest total number of bonus points over all ways to cut the list.**

Write the function `maxPairs(n, a)` (in Python and C: `max_pairs`) that returns this number.
