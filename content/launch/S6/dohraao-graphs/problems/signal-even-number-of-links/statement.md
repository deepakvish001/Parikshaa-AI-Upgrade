**For every tower, find the smallest time in which a readable signal from tower `1` can reach it.** Use `-1` if it cannot.

- There are `n` towers and `m` two-way links. Sending a signal over link `u v w` takes `w` milliseconds.
- Every link **flips** the signal, so a tower can read it only if it has crossed an **even number** of links.
- A signal may pass through a tower or a link more than once; every crossing counts and takes its time again.
- Tower `1` reads its own signal at time `0`.

Write `evenDelays(n, links)` (in Python and C: `even_delays`) that returns the `n` times.
