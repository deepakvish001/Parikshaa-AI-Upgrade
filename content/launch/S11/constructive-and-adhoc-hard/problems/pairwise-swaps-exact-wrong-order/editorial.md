## Problem

**Exchange disjoint pairs of tiles so that exactly K pairs are in the wrong order.**

```text
Input   Output
1       6 4 3 2 5 1 7
7 12
```

6 4 3 2 5 1 7 comes from two exchanges and has 12 wrong pairs. Three tiles can never have exactly 2.

## Understand The Problem

- Each place is in at most one pair, so applying the exchanges twice brings the row back.
- The largest count is `n(n−1)/2`, the reversed row.
- `K` needs 64 bits.

> **Note:** A usual permutation with K inversions is not enough here, because it need not consist of exchanges.

## Coming Up With The Solution

### Example 1: a block of six

Take n = 6 and K = 12. A block of five reaches at most 10, so exchange the ends: that gives 2·6 − 3 = 9 and leaves K = 3 for the inner block of four. Three is the most for a block of three, so drop an end and exchange the ends of that block: 3. The row is 6 4 3 2 5 1.

**Why this example?** It uses both moves, leaving an end and exchanging the ends.

### Brute force

Try every set of disjoint pairs. Their number grows faster than 2^n.

### Optimal

Exchanging the ends of a block of length L makes 2L−3 wrong pairs, and nothing inside changes this. If K fits a block one shorter, leave the right end alone. Otherwise exchange the ends and solve the inner block, of length L−2, with K − (2L−3). Small cases show one missing value: for odd L ≥ 3, max−1 is impossible, because the only rows near the full reverse lose 2 or more. So the rule must not drop an end into that hole. A block of length 4 also needs K = 2 (2 1 4 3) and K = 4 (3 4 1 2) written directly. With these, every other K is reached.

## Writing The Solution

Read the input, call `pairSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pairwise-swaps-exact-wrong-ord-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: assuming every K up to the maximum works, or greedily exchanging whenever it fits.

**Build by recursion on a smaller block, and find the exceptions by brute force on small sizes.**
