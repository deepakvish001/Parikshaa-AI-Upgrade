**Write a function `share(old, workers)` that shares the partitions of an electricity office among its workers again, after some have joined or left, and moves as few partitions as possible.**

The meter readings of a city lie in partitions numbered from 0, one for each area. Each partition is read by exactly one worker. A worker that gets a new partition must first load all its past readings, so every move is expensive.

- `old` is a list: `old[p]` is the name of the worker that had partition `p`, or `None` if nobody had it.
- `workers` is the list of the names of all workers present now, in alphabetical order, at least one.

Some names in `old` may be missing from `workers`: those workers have left. Some names in `workers` may be missing from `old`: they had nothing, for example because they have just joined. The old sharing may be uneven.

Return a new list of the same length: position `p` holds the name of the worker that has partition `p` from now on. It must be

1. **balanced:** count the partitions of every worker in `workers`, also of those with 0. The largest and the smallest count differ by at most 1;
2. **cheapest:** among all balanced lists, it has the fewest moves. A partition is a move when its new worker is not equal to `old[p]`, so a partition that had nobody, or whose worker has left, is always a move.

Several lists can be right. The program prints only the number of moves and the counts, so any right list is accepted. Do not change `old` or `workers`.

**In Java, C++ and JavaScript.**

- For `None`, `old` has `null` in Java and JavaScript and an empty string `""` in C++.
- In Java, `share` is a static method of `Sharing`.
