## Problem

**For each clue, find the first number of roads at which some walk from a to b ends with code c.**

```text
Input    Output
3 4 5    1
1 2 5    2
2 3 6    3
3 3 8    4
1 3 1    0
1 2 5
1 3 3
1 3 11
1 3 1
1 1 0
```

In sample 1 code 3 appears after roads 1 and 2. The loop road then adds 8, and road 4 adds one more circle value.

## Understand The Problem

- A walk may repeat roads, so loops can be added to a route at will.
- `t` counts roads from the start, so the sets of possible codes only grow.
- A clue can be impossible because the places never connect, or because the code never fits.

> **Note:** Walking to a loop and back cancels the road used to get there, so any loop of the group can be used.

## Coming Up With The Solution

### Example 1: one path and one late circle

Three places, roads `1-2` with mark 4, then `2-3` with mark 1, then `1-3` with mark 7. From 1 to 3 the path gives 4 XOR 1 = 5 at t = 2. At t = 3 the circle has value 4 XOR 1 XOR 7 = 2, so 5 and 7 are both possible. A clue with code 7 needs t = 3, and one with code 6 is never possible.

**Why this example?** It shows that a circle does not replace a route; it adds a second value to every code of the group.

### Brute force

Add the roads one at a time for every clue and recompute the group. That is about 16000 times 20000 searches.

### Optimal

In a connected group the codes from a to b are one route's XOR combined with any XOR of circle values: a XOR basis. A union-find joined by size, without path compression, has depth O(log n); keep for each node the time it was attached and the XOR to its parent. Each group keeps a basis whose vectors carry their arrival time; vectors are only added, so the basis at time t is the vectors with time at most t. When groups join, add the child's vectors at the joining time. For a clue, climb until the two places meet, then keep climbing: in each group reduce `c XOR route`, take the largest time used, and accept it if the group was still the top then.

## Writing The Solution

Read the input, call `earliestRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:earliest-road-for-the-password-run]]

The time complexity is O((m + q) · log n · (30 + log n)) and the extra space is O(n · 30).

Common mistake: Keeping the old times of vectors that come from the other group.

**When things are only added, give each one its arrival time and ask for the latest one you need.**
