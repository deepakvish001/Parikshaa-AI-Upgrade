Write three methods that change a mess bill by a list of steps.

- `step(kind, x)` returns a `Function<Integer, Integer>` on the bill `v`: `add` gives `v + x`; `off` gives `v - x` but never below `0`; `half` gives `v / 2` rounded down (`x` unused); `cap` gives `x` when `v` is above `x`, else `v`.
- `inOrder(steps)` returns one function that runs the steps from first to last.
- `lastFirst(steps)` returns one function that runs them from last to first.

For an empty list, both return the bill unchanged. The program adds steps at the end and may remove the last one.
