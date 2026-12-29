Find when two pings moving through towers are first at the same tower.

Every tower `u` passes any ping to one fixed tower, `next[u]`, possibly itself. Passing takes exactly 1 second.

In each of `q` separate questions:

- ping `A` is at tower `a` at second `0`;
- ping `B` is created at tower `b` at second `d`;
- after that, both move once every second.

**For each question, find the first second at which both exist and are at the same tower**, or `-1` if it never happens.

Pings crossing on a link in opposite directions do not count. Before second `d`, ping `B` does not exist.

Write the function `meetTimes(n, next, queries)` (in Python and C: `meet_times`) that returns the answer to every question.
