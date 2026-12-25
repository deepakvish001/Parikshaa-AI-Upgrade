## Problem

**Among all blocks of k neighbouring houses, find the one with the fewest out-of-order pairs.**

```text
Input         Output
6 3           4 0
5 2 4 1 3 6
```

The pairs of a block are counted only inside the block, and the first block with the smallest count is printed.

## Understand The Problem

- A pair needs the earlier reading to be strictly greater.
- All blocks have the same length `k`, and there are n−k+1 of them.
- The count can be near 5·10^9, so use a 64-bit integer.

> **Note:** Counting every block from the start repeats almost all the work.

## Coming Up With The Solution

### Example 1: a short lane

Readings 3, 1, 2, 4 with k = 3. The first block 3, 1, 2 has pairs (3,1) and (3,2), so 2. Now 3 leaves: two smaller readings stay, so subtract 2. Then 4 enters: no reading is greater, so add 0. The new block has 0.

**Why this example?** It shows the two changes of one slide separately.

### Brute force

Count every pair in every block. With k about half of 10^5 this is about 10^14 comparisons.

### Optimal

When the block moves right, the first house leaves. The pairs it formed are with houses that read strictly less, all of them after it. The new house is after everyone else, so it forms pairs with readings strictly greater. Both are counting questions about the readings now in the block. Replace readings by their rank among all values and keep a binary indexed tree of how many of each rank are inside. One slide is a few O(log n) walks. Remember the first start with the smallest count.

## Writing The Solution

Read the input, call `calmestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calmest-meter-block-audit-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: replacing the best on an equal count, which gives the last block of a tie.

**When a window moves, find what the leaving item and the entering item contribute, not the whole window again.**
