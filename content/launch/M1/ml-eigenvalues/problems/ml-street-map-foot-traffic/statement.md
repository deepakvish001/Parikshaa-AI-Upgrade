A map of an old town has `n` street corners and `m` one-way streets. `walkers` people move on it all day. Every minute each of them does one of two things:

- with probability `stay` they **walk on**: they take one of the streets that leave their corner, a street of width `w` being `w` times as likely as a street of width 1
- otherwise they **take the bus**, which drops them at corner `i` with probability $b_i$, where $b_i$ is `bus[i]` divided by the sum of `bus`

If no street leaves their corner, they always take the bus.

After a long day the expected crowd at every corner no longer changes from one minute to the next. With $c_i$ as the crowd of corner $i$ and $p_{ji}$ as the probability that someone who walks on from corner $j$ goes to $i$, this steady crowd satisfies

$$c_i = \text{stay} \cdot \sum_{j} p_{ji} \, c_j + \text{onbus} \cdot b_i$$

Here $p_{ji}$ is 0 for every corner $j$ that no street leaves, and $\text{onbus}$ is the number of people who take the bus in a minute. The crowds sum to `walkers`.

**Write `crowd_at_corners(n, start, end, width, bus, stay, walkers)`.** Street `s` goes from corner `start[s]` to corner `end[s]` with width `width[s]`; these are integer arrays of length `m`. `bus` is a float array of length `n`. Return the `n` crowds as a float array.

Two streets may join the same two corners, and a street may come back to the corner it left. Both count like any other street. `m` may be 0. With `n = 10000` a table of `n` by `n` numbers takes 800 MB.
