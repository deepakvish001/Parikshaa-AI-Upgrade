## Problem

**Find the road whose loss separates the most potter and pit pairs.**

```text
Input       Output
5 5         25 4
5 0 0 0 0
0 0 0 2 3
1 2
2 3
3 1
3 4
4 5
```

Roads 1, 2 and 3 are a loop. Road 4 cuts hamlets 4 and 5 off, which hold all 5 pits, while all 5 potters stay behind: 25 pairs.

## Understand The Problem

- A lost pair is one potter and one pit on different sides after the road is gone.
- A road on a loop loses nothing.
- If two roads join the same hamlets, neither one is the only link.

> **Note:** Only a road whose removal splits the area matters, and such a road is always in the search tree.

## Coming Up With The Solution

### Example 1: a triangle with a tail

Hamlets 1, 2, 3 form a loop and hamlet 4 hangs from hamlet 2. Potters are 3, 0, 0, 1 and pits are 0, 2, 0, 4. The search from 1 finishes hamlet 4 first. Its low link is its own time, so the road to it is a cut. Inside are 1 potter and 4 pits, outside 3 potters and 2 pits: 1·2 + 3·4 = 14.

**Why this example?** Both sides hold potters and pits, so both directions of pairs have to be counted.

### Brute force

Remove each road and search again. That is 60000 searches over 110000 items, far too slow.

### Optimal

Run one depth first search and keep for each hamlet its entry time and its low link, the earliest time reachable from its subtree without using the road it came by. When a child is done, add its potter and pit totals to its parent. If the child's low link is later than the parent's entry time, the road is a cut, and the lost pairs are `p·(Q − q) + (P − p)·q`.

## Writing The Solution

Read the input, call `worstRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:washed-road-potters-lose-pits-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent hamlet instead of the road used to come in, which hides a second parallel road.

**One search gives all cut roads, and subtree sums price each one.**
