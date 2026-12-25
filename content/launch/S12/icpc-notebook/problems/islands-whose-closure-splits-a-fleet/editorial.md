## Problem

**For each set of ship islands, count the islands whose closure disconnects two of the other ships.**

```text
Input     Output
5 5 4     2
1 2       1
2 3       0
3 1       1
3 4
4 5
2 1 5
3 3 4 5
2 1 2
2 3 5
```

In the first map island 3 and island 4 are the only ways to island 5. For ships at 1 and 5 both split the fleet. For ships at 3, 4 and 5, closing 3 leaves 4 and 5 joined, so only 4 counts.

## Understand The Problem

- The closed island's own ship is ignored.
- A ring protects its islands: there is always a second way round.
- A fleet of one ship always gets 0.

> **Note:** Only cut islands can ever split anything.

## Coming Up With The Solution

### Example 1: a fleet on a line with a side island

Take channels 1-2, 2-3, 3-4 and 2-5, with ships at 1, 3 and 5. The joining subtree passes through 2 and ends at 1, 3 and 5. Island 2 has three branches, so it splits. Island 3 is a cut island but it is an end, so it does not. The answer is 1.

**Why this example?** It shows that being a cut island is not enough, the ships must sit on two sides.

### Brute force

Close every island and search the map, for every fleet. That is n searches for each of 30000 fleets.

### Optimal

Find the biconnected blocks and build the block-cut tree. Closing island x separates two ships exactly when x is a cut island and at least two branches of the joining subtree leave it. Root the tree, give cut islands weight 1, and sort the ships by DFS time. The sum of path weights between neighbours in this cycle counts every node of the subtree twice, except the top, which is added once. Then subtract each ship island that is a leaf of the subtree: below the top, no other ship is under it; at the top, all others lie in one child.

## Writing The Solution

Read the input, call `splitters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:islands-whose-closure-splits-a-run]]

The time complexity is O((n + m + sum of k) · log n) and the extra space is O(n + m).

Common mistake: counting a ship island that sits at the end of the subtree, or dropping all ship islands.

**Turn blocks into tree nodes, and a graph question becomes a subtree question.**
