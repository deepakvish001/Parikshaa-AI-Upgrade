A packing hub keeps the day's orders in the order they arrived. For each order we know the **seller** who sent it. The floor manager wants to hand one unbroken run of orders to a single packing team.

A seller is **heavy** in a run if the run has more than `k` of that seller's orders. A run is **allowed** if **at most one** seller is heavy in it. The one heavy seller may have any number of orders, and it can be a different seller for a different run.

**Find the length of the longest allowed run, and the position where it starts.** If several allowed runs have that length, take the one that starts first. Positions are counted from 1.

Write the function `longestRun(n, k, seller)` (in Python and C: `longest_run`) that returns the length and the start.
