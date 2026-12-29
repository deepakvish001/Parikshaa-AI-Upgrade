A kiln must run `n` jobs, numbered `1` to `n`. Job `i` needs heat `heat[i]`: `1` means low and `2` means high. **Find the smallest possible number of heat changes. If no order obeys all the rules, the answer is `-1`.**

- There are `m` rules. A rule `a b` says job `a` must be finished before job `b` starts.
- Jobs run one at a time, every job exactly once, in an order you choose.
- Before the first job, the kiln can be set to either heat for free.
- Later, each time the next job needs the other heat, it counts as **one heat change**.

Write the function `fewestChanges(n, heat, rules)` (in Python and C: `fewest_changes`) that returns it.
