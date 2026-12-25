There are `n` phone towers. Every tower `u` passes any ping it holds to one fixed tower, `next[u]`. A tower may pass to itself. Passing takes exactly 1 second.

You must answer `q` separate questions. In each question:
- ping `A` is at tower `a` at second `0`;
- ping `B` is created at tower `b` at second `d`;
- after that, both pings move once every second.

**For each question, find the first second at which both pings exist and are at the same tower.** If this never happens, the answer is `-1`.

Pings that cross on a link while going in opposite directions do not count: they must be at one tower at the same second. Before second `d`, ping `B` does not exist.

Write the function `meetTimes(n, next, queries)` (in Python and C: `meet_times`) that returns the answer to every question.
