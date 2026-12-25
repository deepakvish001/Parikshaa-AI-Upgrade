## Problem

**Find the first rule that contradicts the earlier ones, and how many counts were still free just before it.**

```text
Input     Output
6 3       3 1
1 4 3 5
1 2 2 1
4 5 1 2
```

The first two rules tie all six pages together, so only 1 count is free. The third rule asks for another difference between pages 4 and 5.

## Understand The Problem

- A rule is `len` facts of the kind "page y = page x + d".
- Two stretches may overlap.
- `f` is the number of groups of pages just before the clashing rule.

> **Note:** A clashing rule may join some pages before the clash is seen, so remember `f` before each rule.

## Coming Up With The Solution

### Example 1: a ladder of pages

Rule `1 2 3 4` on 4 pages gives 0, 4, 8, 12 above page 1, so f = 1. Then `1 3 2 8` agrees. Then `1 4 1 10` wants 10 where 12 is fixed, so t = 3.

**Why this example?** The two stretches overlap, so one rule builds a chain.

### Brute force

Make an edge for every fact and check all groups after each rule. There can be 900 million edges.

### Optimal

Keep a union-find with differences for every block length 2^k, where an element is the block starting at a page. A rule of length len is covered by two blocks of the largest 2^k that fits. To join blocks: if they are in one group, the known difference must equal d, else it is a clash. If not, join them and then join their left halves and right halves with the same d. So every group at a level is also true one level down, and a join can happen at most n - 1 times per level.

## Writing The Solution

Read the input, call `firstClash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:register-copy-rules-first-clas-run]]

The time complexity is O(n log² n + q log n) and the extra space is O(n log n).

Common mistake: stopping at a pair that is already in one group without comparing the difference.

**Join power-of-two blocks, and go down only when the join is new.**
