## Problem

**Find the dot product of two very long lists given by their non-zero entries.**

```text
Input   Output
8 4 5   26
1 3
3 -2
6 4
8 5
1 10
2 7
3 6
6 2
7 9
```

Dishes 1, 3 and 6 appear in both lists and give 30, -12 and 8, so the total is 26.

## Understand The Problem

- A dish missing from a list has value 0 there, so its product is 0.
- The menu length `n` can be a billion, but each list has at most 25000 entries.
- Entries come in any order.

> **Note:** The answer can reach 2.5 * 10^12, so it needs 64 bits.

## Coming Up With The Solution

### Example 1: two short lists in mixed order

Plate counts: dish 4 has 2, dish 9 has 5. Gains: dish 9 has -3, dish 1 has 8, dish 4 has 10. Dish 4 gives 20 and dish 9 gives -15, so the total is 5.

**Why this example?** The orders differ, so matching by position in the list would be wrong.

### Brute force

Compare every entry of one list with every entry of the other. That is up to 625 million comparisons.

### Optimal

Put the longer list in a map. Walk the shorter list and look each dish up. A found dish adds `count * gain`. In an interview, the follow-up is sorted lists with two pointers, or binary search when one list is far shorter.

## Writing The Solution

Read the input, call `sparseDot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-sparse-dish-total-run]]

The time complexity is O(p + q) and the extra space is O(max(p, q)).

Common mistake: looping over all `n` dishes, or adding the products in a 32-bit int.

**With sparse data, the work should follow the entries, not the length.**
