Return the steady crowd at every corner of a town with `n` corners and `m` one-way streets.

`walkers` people move all day. Every minute each one:

- with probability `stay` **walks on** along a street leaving their corner; a street of width `w` is `w` times as likely as one of width 1;
- otherwise **takes the bus**, which drops them at corner `i` with probability $b_i$ = `bus[i]` divided by the sum of `bus`.

If no street leaves their corner, they always take the bus.

In the long run the expected crowd stops changing. With $c_i$ the crowd at corner $i$ and $p_{ji}$ the probability that a walker from corner $j$ goes to $i$:

$$c_i = \text{stay} \cdot \sum_{j} p_{ji} \, c_j + \text{onbus} \cdot b_i$$

$p_{ji}$ is 0 for a corner $j$ that no street leaves, and $\text{onbus}$ is the number of people taking the bus in a minute. The crowds sum to `walkers`.

**Write `crowd_at_corners(n, start, end, width, bus, stay, walkers)`.** Street `s` goes from `start[s]` to `end[s]` with width `width[s]` (integer arrays of length `m`). `bus` is a float array of length `n`.

**Return the `n` crowds as a float array.**

- Two streets may join the same two corners, and a street may return to its own corner; both count like any other.
- `m` may be 0.
- With `n = 10000` an `n` by `n` table takes 800 MB.
