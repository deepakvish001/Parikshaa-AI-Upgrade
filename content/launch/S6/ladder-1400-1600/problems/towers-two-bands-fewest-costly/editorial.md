## Problem

**Put clashing towers on different bands using as few paid towers as possible.**

```text
Input   Output
6 4     2
1 2
1 3
1 4
5 6
```

Tower 1 clashes with 2, 3 and 4, so paying only for tower 1 covers that group. The pair 5 and 6 needs one paid tower.

## Understand The Problem

- A clashing pair must be on different bands.
- Towers that are not connected through pairs can be decided separately.
- A tower with no pair stays free.

> **Note:** If three towers clash with each other, the answer is `-1` even if the rest is fine.

## Coming Up With The Solution

### Example 1: a path and a lonely tower

Take 5 towers with pairs 1-2, 2-3, 3-4. Put 1 on one band, then 2 on the other, 3 on the first and 4 on the second. Each colour has 2 towers, so this group pays 2. Tower 5 has no pair and pays nothing. The answer is 2.

**Why this example?** It shows that a lonely tower is its own group with a smaller side of zero.

### Brute force

Try all ways of choosing the paid towers and check every pair. With 60000 towers there are far too many ways.

### Optimal

In a connected group, the band of one tower fixes the bands of all others: neighbours are always opposite. So a group has exactly two valid colourings, which swap the colours, or none. Walk the group with a queue and give each new tower the opposite band. If a neighbour already has the same band, return -1. Otherwise add the smaller of the two counts. Groups are independent, so the sum of these minimums is the best total.

## Writing The Solution

Read the input, call `costlyTowers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:towers-two-bands-fewest-costly-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: always paying for the colour that the start tower did not get. The start tower may sit on the bigger side.

**Each component is free to flip, so take its smaller side.**
