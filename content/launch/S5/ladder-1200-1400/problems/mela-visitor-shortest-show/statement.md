The Dussehra mela in Kota runs for many days, and its stage never rests. The organisers have a list of `n` shows: puppet shows, magic, Ramleela scenes, a mimicry act. Show `i` runs in **every minute from minute `l[i]` to minute `r[i]`**, both included. So its length is `r[i] - l[i] + 1` minutes. Shows can overlap: there are several stages.

`q` visitors come to the mela. Visitor `j` arrives at minute `t[j]`. Each visitor is in a hurry and wants to watch the **shortest** show that is running at the minute they arrive. A show is running at minute `t` when `l ≤ t ≤ r`; a show that ends at minute `t` is still running at minute `t`.

**For each visitor, in the order of the input, print the length of the shortest show running at their minute. If no show is running then, print `-1`.**

For example, with the shows `1 10`, `3 5` and `4 8`, a visitor at minute `4` can watch any of the three; the shortest is `3 5`, of length `3`. A visitor at minute `9` finds only `1 10` running, of length `10`.

Write the function `shortestShows(shows, times)`, which returns the answers in the order of the visitors. In Python and C the name is `shortest_shows`. With up to `100000` shows and `100000` visitors, letting every visitor look through every show is far too slow.
