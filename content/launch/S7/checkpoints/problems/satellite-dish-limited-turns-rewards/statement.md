Choose where a dish points in each of `n` hours so that the data received is as large as possible.

- The dish can point at planets `0`, `1` and `2`. In hour `i` it receives `g[i][p]` megabytes if it points at planet `p`.
- Before the first hour it points at planet `0`. At the start of any hour it may turn.
- Turning between `p` and `q` uses `|p - q|` units of fuel.
- There are `k` units of fuel for the whole job. Not all need be used.

**Return the largest total number of megabytes.**

Write the function `mostData(k, g)` (in Python and C: `most_data`) that returns this total.
