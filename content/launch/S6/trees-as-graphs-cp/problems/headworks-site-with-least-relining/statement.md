A canal tree has `n` junctions and `n - 1` channels. Each channel is lined with a slope: water can flow only **from `u` to `v`**, and the channel is `len` metres long. Relining a channel turns its slope around and costs `len` metres of work.

New headworks will be built at **one of `k` surveyed sites**, which are junctions. After relining, water from the headworks must be able to reach **every** junction.

**Choose the site that needs the fewest metres of relining, and give that number.** If several sites need the same amount, take the smallest junction number.

Write the function `bestSite(n, sites, u, v, len)` (in Python and C: `best_site`) that returns the site and the metres.
