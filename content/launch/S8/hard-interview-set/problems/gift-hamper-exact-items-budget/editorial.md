## Problem

**Count the sets of exactly k gifts whose total is between lo and hi.**

```text
Input     Output
4 2 5 7   4
1 4 3 2
```

The six pairs of 1, 4, 3, 2 cost 5, 4, 3, 7, 6 and 5. Four of them are between 5 and 7.

## Understand The Problem

- A hamper is a set of gifts, so equal prices on different gifts count separately.
- Exactly `k` gifts, not at most `k`.
- Totals reach 34 billion, so they need 64 bits.

> **Note:** n is only 34. It is too big to try all sets, and small enough to try all sets of one half.

## Coming Up With The Solution

### Example 1: six gifts in two halves of three

Let the left gifts be 2, 5, 6 and the right gifts 1, 3, 7, with k = 2 and range 8 to 9. With 0 left gifts we need a right pair: 4, 8, 10, so one hit. With 1 left gift, 2 meets 7 (9), 5 meets 3 (8), 6 meets 3 (9): three hits. With 2 left gifts (7, 8, 11) and no right gift, 8 is one hit. Total 5.

**Why this example?** It uses all three ways of sharing the two gifts between the halves.

### Brute force

Try every set of k gifts. With 34 gifts and k = 17 there are more than 2 billion sets.

### Optimal

Each half has at most 2^17 sets. Store their sums in groups by the number of gifts. A left sum with c gifts pairs only with right sums of k - c gifts, and it must be between lo - s and hi - s. Sort each right group and use two binary searches.

## Writing The Solution

Read the input, call `countHampers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gift-hamper-exact-items-budget-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: forgetting the size of a set and matching any left sum with any right sum.

**When n is near 35, think of two halves.**
