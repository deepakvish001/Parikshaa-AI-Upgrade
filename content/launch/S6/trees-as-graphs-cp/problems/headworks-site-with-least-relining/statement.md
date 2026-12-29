Pick one of `k` sites of a directed canal tree as the source, so that reversing channels costs the fewest metres.

- There are `n` junctions and `n - 1` channels. Water flows only **from `u` to `v`**, and the channel is `len` metres long.
- Relining a channel turns its direction around and costs `len` metres.
- The headworks is built at **one of `k` surveyed sites**, which are junctions.
- After relining, water from the headworks must reach **every** junction.

**Return the site needing the fewest metres of relining, and that number.** On a tie, take the smallest junction number.

Write the function `bestSite(n, sites, u, v, len)` (in Python and C: `best_site`) that returns the site and the metres.
