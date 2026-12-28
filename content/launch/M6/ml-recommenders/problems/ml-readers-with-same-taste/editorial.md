## Problem

**Measure how alike two rows (or columns) of a rating table are on the cells both have filled, and name the best pair.**

```text
Input     Output
1         0 1
3 4 0     1.00000000 1.00000000 0.67267279
5 3 0 0   1.00000000 1.00000000 0.65079137
4 0 2 0   0.67267279 0.65079137 1.00000000
1 5 4 0
```

Readers 0 and 1 share one book only, and one shared book always gives exactly 1, more than 0.6727 and 0.6508.

## Understand The Problem

- A `0` is a missing rating, not a low one.
- The sum of squares of a reader depends on the partner, because the shared books change.
- For `axis = 1` everything happens between columns.

> **Note:** Look at sample 1 again: the winning pair agrees on nothing, one gave 5 stars and the other 4. With one shared book the angle between two positive numbers is always 0. Real systems therefore ask for a few shared ratings before they believe a similarity.

## Coming Up With The Solution

### Example 1: a hostel room

Reader A has 3, 4, 0 and reader B has 4, 3, 5. Shared: the first two books. Top: 12 + 12 = 24. Bottom: 5 × 5 = 25. The similarity is 0.96. With all three books B's length would be 7.07 and the answer a wrong 0.68.

**Why this example?** The third book is read by B only, and it shows how much one unshared rating can hurt.

### Brute force

For each pair walk over the books, skip the unshared ones and keep three sums. It is right; with 200 readers and 200 books it takes 8 million small steps in a Python loop.

### Optimal

Turn the table over when `axis` is 1. Let `R` be the table and `B` a table with 1 where a rating exists. `R` times its transpose gives every top. The squares of `R` times the transpose of `B` give, for each pair, the first one's square sum on shared cells; its transpose gives the second one's. Divide only where the bottom is above 0.

## Writing The Solution

Read the input, call `closest_pair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · m) and the extra space is O(n^2).

Common mistake: Dividing by the lengths of the full rows. That treats an unread book as a book with zero stars.

**Compare people only on what both have tried.**
