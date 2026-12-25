## Problem

**Turn `s` into `t` at the lowest cost when blocks have an opening fee.**

```text
Input   Output
abcd    4
ad
3 2 1
```

Removing bc as one block costs 4, while two separate removals would cost 6.

## Understand The Problem

- A change costs `r` for each letter.
- A block pays `o` once and `e` for every letter.
- Kept letters are free.

> **Note:** A change can also be replaced by a removal plus an addition, and the table considers both.

## Coming Up With The Solution

### Example 1: one block or two

To turn kkaabb into kk with o = 3 and e = 1, removing aabb at once costs 7. Removing aa and then bb as two blocks costs 10.

**Why this example?** It shows that keeping a block open is worth remembering.

### Brute force

Try every block length at every step, without memory. It grows exponentially.

### Optimal

For each pair of prefixes keep the best cost, the best cost that ends inside a removed block, and the best that ends inside an added block. A removal either extends the block for e or opens a new one for o + e, from the best cost above. Additions work the same from the left. The best cost is the smallest of keep or change, removal and addition. One row is enough.

## Writing The Solution

Read the input, call `editCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:guest-list-fix-in-blocks-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping only the cheapest way for a pair and remembering its last step. A dearer way with an open block can win later.

**When a cost depends on whether something is already open, give "open" its own table.**
