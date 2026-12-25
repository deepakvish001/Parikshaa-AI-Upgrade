## Problem

**For each island, find the longest run of numbers in its subtree when one extra number may be painted.**

```text
Input     Output
4         5 3 2 2
5 2 3 6
1 2 1
```

Island 1 has 2, 3, 5 and 6, so painting 4 joins two blocks into a run of 5.

## Understand The Problem

- A run is a set of numbers without a gap, and copies count once.
- The spare can fill one gap or extend one block.
- Every island is answered separately, from its own subtree.

> **Note:** With one float the answer is already 2.

## Coming Up With The Solution

### Example 1: two blocks and a hole

Suppose a group holds 20, 21 and 24. The block 20 to 21 has length 2, so the spare gives 3. Now 23 arrives and forms the block 23 to 24. Between the two blocks only 22 is missing, so the run is 20 to 24, of length 5.

**Why this example?** The long run appears when the second block is updated, and it needs a look past the hole.

### Brute force

Gather the numbers of every subtree from nothing and walk from each number. On a single line of islands this is about n squared over two.

### Optimal

Keep for every block its two ends in an array over the sorted distinct numbers. A new number joins its neighbour blocks, then three lengths are possible: the block plus one, or the block, the hole and the next block on either side. Blocks only grow, so the best never falls. Keep the structure of the heavy child and add the numbers of the other parts of the subtree. A number moves only into a group at least twice as large, so it is added about log n times. After a light child is answered, clear what it added.

## Writing The Solution

Read the input, call `longestRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:island-float-numbers-run-one-s-run]]

The time complexity is O(n log² n) or better and the extra space is O(n).

Common mistake: forgetting to reset the best length after clearing a light subtree, so a sibling sees a run that is not there.

**Add small to large, and record the answer while adding.**
