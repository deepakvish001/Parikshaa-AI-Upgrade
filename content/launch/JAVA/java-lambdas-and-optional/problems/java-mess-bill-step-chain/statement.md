The mess manager changes a bill by a list of steps. A new step is added at the end of the list, and the last step can be removed.

**Write three methods.**

- `step(kind, x)` returns a `Function<Integer, Integer>` on the bill `v`: `add` gives `v + x`; `off` gives `v - x` but never below `0`; `half` gives `v / 2` rounded down (`x` is not used); `cap` gives `x` when `v` is above `x`, else `v`.
- `inOrder(steps)` returns one function that runs the steps from first to last.
- `lastFirst(steps)` returns one function that runs them from last to first.

For an empty list, both functions give the bill back unchanged. The rest of the program is written for you.
