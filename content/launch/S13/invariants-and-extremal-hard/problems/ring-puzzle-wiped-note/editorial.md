## Problem

**Add the shortest distances from the state to all states that fit the note.**

```text
Input   Output
2       18
100     34
??1
0101
?1?0
```

The state 100 is place 1 on the line. The states with ring 3 on are places 4 to 7, at distances 3, 4, 5, 6, which add up to 18. The state 0101 is place 12, and the fitting places 2 to 5 give 34.

## Understand The Problem

- The first letter of a string is ring 1, the free one.
- With `q` wiped letters there are `2^q` sheets.
- Fitting places can lie on both sides of the given place.

> **Note:** Every state has at most two moves: ring 1, and the ring after the first ring that is on.

## Coming Up With The Solution

### Example 1: fitting places on both sides

Take 2 rings. In the order of the walk the states are 00, 10, 11, 01, places 0 to 3. From 11 with the note `?0` the places 0 and 1 fit: 2 + 1 = 3. With the note `0?` the places 0 and 3 fit: 2 + 1 = 3, one on each side.

**Why this example?** Signed differences would cancel in the second case.

### Brute force

Search level by level over all states. With n rings there are 2^n states, hopeless beyond 25 rings.

### Optimal

Let bit i of the place be the XOR of rings i to n. One move adds 1 to the place, the other takes 1 away, so distance is a difference. From the lowest bit up, keep the number of fitting lower parts and their sum, for bit i equal to 0 and to 1. A fixed ring decides the next lower bit from the bit above it, and a wiped ring allows both. Then go from the top bit down along the given place. At a wiped or disagreeing ring, the group that leaves here is wholly larger or wholly smaller, so add its sum with the right sign. Stop at the first ring that disagrees.

## Writing The Solution

Read the input, call `totalMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-puzzle-wiped-note-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding signed differences instead of distances.

**When moves form a line, number the states and count with numbers.**
