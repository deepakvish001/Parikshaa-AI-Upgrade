## Problem

**Count the track pieces on the way from station a to station b.**

```text
Input                           Output
10                              3
10 20 30 41 25 -1 -1 -1 -1 55
41 55
```

In sample 1, station 41 is under 20, and station 55 is under 25, which is also under 20. The way is 41, 20, 25, 55, so it has 3 pieces.

## Understand The Problem

- Count pieces, not stations.
- The only way goes up from `a` to a turning station and then down to `b`.
- The turning station is the lowest one above both.

> **Note:** The junction at the top is used only when `a` and `b` lie in different halves.

## Coming Up With The Solution

### Example 1: a way through the top

Take `1 2 3 4 5 6 7` with a = 4 and b = 6. Above 4 we note: 4 needs 0 pieces, 2 needs 1, 1 needs 2. Climb from 6: go to 3 (1 piece), then to 1 (2 pieces). Station 1 is on the list, so the total is 2 + 2 = 4.

**Why this example?** Here the turn is at the junction, the longest kind of trip in this small tree.

### Brute force

Spread from `a` outwards one piece at a time until `b` appears. It needs the links in both directions and visits the whole network.

### Optimal

Keep the parent of every station. Climb from `a` and record how many pieces each station above it needs. Then climb from `b` and count pieces until you meet a recorded station. The answer is your count plus the recorded number. Both climbs are no longer than the height, and reading the tree is O(n).

## Writing The Solution

Read the input, call `piecesBetween`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:track-pieces-between-two-stati-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding both full ways to the junction. The pieces above the turning station are not travelled at all.

**Distance = way up from a plus way up from b, up to where they meet.**
