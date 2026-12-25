## Problem

**Count the blocks of at least `k` tickets whose pair sums, taken from both ends inwards, are all equal.**

```text
Input       Output
5 3         2
1 4 2 5 3
```

In `1 4 2 5` we get 1 + 5 = 6 and 4 + 2 = 6. In `4 2 5 3` we get 4 + 3 = 7 and 2 + 5 = 7. The whole row gives 4, 9 and 4, so it fails.

## Understand The Problem

- A block is one stretch of neighbouring tickets.
- The sum must be the same within one block; different blocks may have different sums.
- Only blocks with at least `k` tickets are counted.

> **Note:** A block of 2 tickets has one sum, so it is always paired.

## Coming Up With The Solution

### Example 1: a row of equal steps

Take `2 5 8 11`. The pair sums are 13 and 13. The differences are 3, 3, 3, which read the same both ways. Every block of this row works.

**Why this example?** Equal steps show the link between the sums and the differences with very small numbers.

### Brute force

Take every block and compute all its pair sums. There are about 5 billion blocks for 100000 tickets, and each one needs a walk, so this is far too slow.

### Optimal

Two neighbouring sums are equal when `a[l] + a[r] = a[l+1] + a[r-1]`. Rearranged, `a[l+1] - a[l] = a[r] - a[r-1]`. So the first difference equals the last one, and the same holds inwards. A block with `k` tickets has `k - 1` differences, so count palindromes of length at least `k - 1` in the difference list. Put a separator between the differences and keep, at each centre, the longest palindrome radius `r`. The mirror trick makes this O(n). The lengths at that centre are `r, r - 2, ...`, so add `(r - k + 1) // 2 + 1` when `r ≥ k - 1`.

## Writing The Solution

Read the input, call `pairSumRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-rows-with-equal-pair-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the count in a 32-bit integer. With equal numbers it is about 5 billion.

**A condition on sums from both ends is often a palindrome hidden in the differences.**
