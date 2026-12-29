**Find how many different numbers `k` of blue poles are possible, and the possible `k` closest to `h`.** There are `n` crossings and `m` roads; each crossing's pole is painted blue or white. Each road joins two different crossings with a rule:

- rule `0`: both ends have the **same** colour;
- rule `1`: the ends have **different** colours.

A painting is allowed if every rule holds. `k` is **possible** if some allowed painting has exactly `k` blue poles. On a tie for closest, take the smaller. If no painting is allowed, the answer is `-1`.

Several roads may join two crossings, and their rules may clash.

Write `bluePoles(n, roads, h)` (in Python and C: `blue_poles`) that returns the two numbers, with `0` as the first when no painting is allowed.
