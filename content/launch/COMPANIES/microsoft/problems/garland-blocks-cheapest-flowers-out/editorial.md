## Problem

**Make every block of equal flowers fit its limit at the smallest total cost.**

```text
Input                                                 Output
aabacc                                                14
2 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
5 2 9 4 7 3
```

The `b` must go. Its two sides join into three `a`, and one extra `a` is removed at cost 2. One `c` is removed at cost 3.

## Understand The Problem

- A block is a group of equal letters that touch each other.
- A limit of `0` removes every flower of that kind.
- Removing a flower can join two blocks into one.

> **Note:** Do the forced removals first. Only then are the blocks the real blocks.

## Coming Up With The Solution

### Example 1: a flower that forms a bridge

Take `ddxdd` where `d` has limit 3 and `x` has limit 0, with costs 8, 2, 1, 6, 9. The `x` leaves for 1. Now `dddd` is one block of four, one too many. Its costs are 8, 2, 6, 9, so the flower costing 2 goes. The total is 3.

**Why this example?** Without joining the two sides, both halves of length 2 would look fine and the answer would wrongly be 1.

### Brute force

Try all sets of flowers to keep and check each one. With 100000 flowers there are far too many sets.

### Optimal

Removing a whole block of a kind with a positive limit never helps: it costs money and may join two blocks of another kind. So only the zero-limit flowers leave completely. After that each block stands alone, and it must lose `length - limit` flowers. Losing the cheapest ones is clearly best, so sort the costs of the block and add the smallest. The total can pass 32 bits.

## Writing The Solution

Read the input, call `trimCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garland-blocks-cheapest-flower-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: finding the blocks in the original string, before the zero-limit flowers are gone.

**First apply what is forced, then treat every block by itself.**
