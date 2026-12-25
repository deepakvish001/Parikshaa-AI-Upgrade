A farm store has `n` packets of fertiliser. There are `m` nutrients, numbered `0` to `m - 1`. Packet `i` is a number `a[i]`: bit `j` is `1` when it has nutrient `j`. Different packets may have the same nutrients.

A farmer makes a **plan**: a list of packets used one season after another. Each next packet must have **all nutrients of the one before it, and at least one more**.

**Find the largest number of packets in a plan, and how many plans have that many packets.** Two plans differ if they use a different packet in some season, even a packet with the same nutrients. The number of plans can be huge, so give it **modulo 1000000007**.

Write the function `longestPlan(m, a)` (in Python and C: `longest_plan`) that returns the length and the number of plans.
