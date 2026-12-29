You get the sellers of `n` orders, in arrival order. **Find the length of the longest allowed run, and the position where it starts.**

- A run is an unbroken stretch of orders.
- A seller is **heavy** in a run if the run has more than `k` of that seller's orders.
- A run is **allowed** if **at most one** seller is heavy in it. That seller may have any number of orders, and can differ from run to run.
- If several allowed runs have the largest length, take the one that starts first. Positions are counted from 1.

Write the function `longestRun(n, k, seller)` (in Python and C: `longest_run`) that returns the length and the start.
