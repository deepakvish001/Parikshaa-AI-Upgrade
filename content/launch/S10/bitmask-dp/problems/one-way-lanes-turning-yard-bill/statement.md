Give every lane a direction, with no cycles, so that the total yard price is smallest.

- There are `n` hamlets and `m` lanes. A lane joins two hamlets; no two lanes join the same pair.
- **Every** lane becomes one-way. Following the arrows, you must never return to a hamlet you left.
- If `k` lanes point **into** hamlet `v`, its yard costs `yard[v][k]`. Prices are given for every `k` from `0` to the number of lanes at `v`, and can go up and down in any way.

**Find the smallest total yard price.**

Write the function `cheapestYards(n, lanes, yard)` (in Python and C: `cheapest_yards`) that returns this total.
