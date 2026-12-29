For each family, find the last number of arrivals after which `f` neighbouring chairs are still empty.

- A bench has `n` chairs, numbered `1` to `n`, all empty at the start.
- `k` passengers arrive one by one. The `t`-th sits on `chair[t]` and stays.
- `q` families each have size `f` and want `f` **empty chairs next to each other**.

**For every family, find the largest `t` from `0` to `k` such that after the first `t` arrivals there are still `f` empty chairs side by side.** If even the empty bench is too short, answer `-1`. Questions do not change the bench.

Write the function `lastMoment(n, chair, families)` (in Python and C: `last_moment`) that returns one answer per family.
