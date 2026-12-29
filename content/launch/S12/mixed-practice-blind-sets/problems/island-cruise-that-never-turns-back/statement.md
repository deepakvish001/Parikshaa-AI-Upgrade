**Count the different tours from island `s` to island `t` that use exactly `K` lanes, modulo `10^9 + 7`.**

- There are `n` islands and `m` lanes. Each lane joins two different islands and can be sailed both ways. No two lanes join the same pair.
- A tour sails exactly `K` lanes, one after another. Islands and lanes may be used again and again.
- **A lane is never sailed and then, as the very next move, sailed back.**
- A tour is the list of islands visited in order.

Write the function `countCruises(n, m, s, t, K, lanes)` (in Python and C: `count_cruises`) that returns this count.
