There are `n` shows and `q` visitors. Show `i` runs in **every minute from `l[i]` to `r[i]`**, both included, so its length is `r[i] - l[i] + 1` minutes. Shows can overlap. Visitor `j` arrives at minute `t[j]`.

A show is running at minute `t` when `l ≤ t ≤ r`; one that ends at minute `t` is still running then.

**For each visitor, in input order, print the length of the shortest show running at their minute, or `-1` if no show is running.**

For example, with the shows `1 10`, `3 5` and `4 8`, at minute `4` all three run and the shortest is `3 5`, of length `3`. At minute `9` only `1 10` runs, of length `10`.

Write the function `shortestShows(shows, times)` (in Python and C: `shortest_shows`), which returns the answers in the order of the visitors. With up to `100000` shows and `100000` visitors, letting every visitor look through every show is far too slow.
