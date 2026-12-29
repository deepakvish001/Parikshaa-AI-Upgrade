Find the smallest length `L` such that `k` light strings of that length light every house.

House `i` stands at position `x[i]` metres; two houses can share a position. All `k` strings have the same length `L`. A string from `p` to `p + L` lights every house with `p ≤ x[i] ≤ p + L`; length 0 lights one spot. Strings may overlap, and some may stay unused.

There are `t` lanes. **For each lane, print the smallest whole `L` that works.**

Write `shortestString(pos, k)` (in Python and C: `shortest_string`). A lane has up to `10^5` houses and positions up to `10^9`, so trying every length is too slow.
