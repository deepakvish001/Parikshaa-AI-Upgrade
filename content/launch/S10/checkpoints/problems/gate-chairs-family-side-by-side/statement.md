The waiting area of a gate has one long bench of `n` chairs, numbered `1` to `n`. At the start all are empty. Then `k` passengers arrive one by one. The `t`-th passenger sits on chair `chair[t]` and stays there.

Before boarding starts, `q` families ask the desk the same kind of question. A family of size `f` wants `f` **empty chairs next to each other**.

**For every family, find the largest `t` from `0` to `k` such that right after the first `t` arrivals there are still `f` empty chairs side by side.** If even the empty bench is too short for them, the answer is `-1`. The questions do not change the bench.

Write the function `lastMoment(n, chair, families)` (in Python and C: `last_moment`) that returns one answer for every family.
