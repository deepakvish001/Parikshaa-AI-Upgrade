## Problem

**Keep the source of every pole and report the total house wire of a range.**

```text
Input         Output
4 4           80
10 20 30 50   40
1 2 1 1       20
2 1 4
1 2 4 3
2 1 4
2 3 4
```

At first all poles use pole 1 and need 80 metres. After the change, poles 2 to 4 use pole 3 and need 40 metres in all, and poles 3 and 4 need 20.

## Understand The Problem

- Entry 1 changes only which pole each pole in the range takes power from. Positions never move.
- A pole that is its own source needs no wire.
- The source may be far outside the range.

> **Note:** The wire of one pole depends on its own place and its source. So a whole block with one source has a formula.

## Coming Up With The Solution

### Example 1: one source in the middle

Take poles at metres 2, 4 and 9, each with 1 house, all fed from the pole at 4. The left pole needs 2, the middle one 0, the right one 5. With running totals the block is `4·2 - (2+4)` on the left part plus `9 - 4·1` on the right, which is 2 + 5 = 7.

**Why this example?** The source sits inside the block, so both sides of the formula are used.

### Brute force

Keep a source for every pole and walk over the range for each entry. With 30000 poles and 30000 entries this is about 900 million steps.

### Optimal

Build running totals of `w` and of `w · pos` once. A node with poles `a..b` and source `p` splits at `p`: on the left the wire is `pos[p] · W - WX`, on the right it is `WX - pos[p] · W`. So a node can take a new source in O(1). Keep a segment tree with a lazy source, push it down before going into children, and add the two children on the way back.

## Writing The Solution

Read the input, call `wireCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:poles-fed-from-chosen-substati-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: using one absolute value for the whole node. It is wrong when the source is inside the node.

**A lazy tag can be any value, if a node can compute its answer from that tag alone.**
