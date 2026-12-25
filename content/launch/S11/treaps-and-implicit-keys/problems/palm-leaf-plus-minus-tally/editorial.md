## Problem

**Keep a row under block moves and reversals, and report alternating sums of blocks.**

```text
Input       Output
5 6         15
8 3 5 2 7   -1
3 1 5       2
2 1 4       0
3 1 5
3 2 3
1 1 2 3
3 1 4
```

The first check sees the untouched row. After places 1 to 4 are turned, the same five folios give -1 instead of 15.

## Understand The Problem

- A move takes a block out and puts it back after `p` of the remaining folios.
- The signs start afresh at the first folio of the checked block.
- Every place refers to the current row.

> **Note:** The signs belong to places, not to folios. A moved folio may change its sign.

## Coming Up With The Solution

### Example 1: joining two pieces

Take the pieces 6 2 1 and 4 3. Their tallies are 5 and 1. Joined, the row is 6 2 1 4 3. The left piece has 3 folios, so the right piece starts with a minus: 5 - 1 = 4. Indeed 6 - 2 + 1 - 4 + 3 = 4.

**Why this example?** The left piece has odd length, which is the case where the right tally must be subtracted.

### Brute force

Keep a list and rebuild it for each move. Every check walks its block. With 60000 folios and 30000 works this is about 10^9 steps.

### Optimal

Put the folios in a treap ordered by place, using subtree sizes. A block is two splits away, and any order of pieces is a few merges. For a node with left subtree of size s, the tally is `left + v - right` when s is even and `left - v + right` when s is odd. A reversal is marked lazily. Reversing a piece of odd length keeps its tally, and of even length negates it, so the mark updates the node at once.

## Writing The Solution

Read the input, call `alternatingReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:palm-leaf-plus-minus-tally-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: marking a reversal and forgetting that the stored tally of that piece may change sign right away.

**An aggregate fits a treap when two pieces can be joined, and a piece reversed, from stored numbers alone.**
