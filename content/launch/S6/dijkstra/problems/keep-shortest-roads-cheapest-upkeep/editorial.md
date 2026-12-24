## Problem

**Choose roads with the least total upkeep so that every shortest distance from the hub stays the same.**

```text
Input     Output
4 6       8
1 2 2 5
1 3 4 1
1 4 9 1
2 3 2 7
3 4 1 3
2 4 3 2
```

The kept roads are 1-2, 1-3 and 2-4, with upkeep 5 + 1 + 2 = 8. The road 1-4 is too long to matter.

## Understand The Problem

- Length decides distances and upkeep decides the price.
- The roads that are kept must keep every distance exact, not nearly equal.
- With one area the answer is 0.

> **Note:** Lengths are positive, so following last roads backwards always moves nearer to the hub and cannot make a loop.

## Coming Up With The Solution

### Example 1: two equal ways to one area

Take areas 1, 2, 3 and 4. Area 4 can be reached through 2 or through 3 with the same length. The road from 2 costs 9 and the road from 3 costs 2, so keep the road from 3.

**Why this example?** The first road found by a search may not be the cheap one.

### Brute force

Improve distances over all roads until nothing changes, then pick the cheapest last road for each area. A long line needs thousands of rounds.

### Optimal

Call a road from u to v tight when dist[u] + length equals dist[v]. An area keeps its distance only if it has a kept tight road coming in. Choosing one tight road for every area is also enough, since going back along them reaches the hub with the right length. The choices do not affect each other, so take the cheapest one for each area.

## Writing The Solution

Read the input, call `cheapestUpkeep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keep-shortest-roads-cheapest-u-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: keeping the cheapest connected network, or the first shortest path tree found.

**One cheapest tight edge into every vertex gives the cheapest shortest path tree.**
