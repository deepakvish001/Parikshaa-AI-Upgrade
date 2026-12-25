A potters' workshop has one kiln and `n` jobs, numbered `1` to `n`. Job `i` needs the kiln at heat `heat[i]`: `1` means low and `2` means high.

There are `m` rules. A rule `a b` says that job `a` must be finished before job `b` starts. Jobs run one at a time, and every job runs exactly once. You choose the order.

Before the first job, the kiln can be set to either heat for free. Later, each time the next job needs the other heat, it counts as **one heat change**.

**Find the smallest possible number of heat changes. If no order obeys all the rules, the answer is `-1`.**

Write the function `fewestChanges(n, heat, rules)` (in Python and C: `fewest_changes`) that returns it.
