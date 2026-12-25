## Problem

**Add up the number of carries of `a[i] + a[j]` over all pairs `i < j`.**

```text
Input   Output
3       2
9 1 8
```

In sample 1 the pair 9 and 1 carries once, the pair 9 and 8 carries once, and 1 and 8 never. The total is 2.

## Understand The Problem

- A carry that is passed on also rings the bell.
- Each pair is added once, and a bill is never added to itself.
- The total needs 64 bits.

> **Note:** A carry depends only on the columns at and below it.

## Coming Up With The Solution

### Example 1: a chain

Take 3, 5, 6 with `k = 2`: the remainders mod 4 are 3, 1, 2. Sorted: 1, 2, 3. Pairs with sum at least 4: (1, 3) and (2, 3), so two pairs carry out of column 1.

**Why this example?** It shows that one column can be counted without looking at the higher ones.

### Brute force

Add every pair by columns. With 60000 bills there are 1.8 billion pairs, each with up to 31 columns.

### Optimal

Whether column `k-1` carries depends only on the lowest `k` bits of the two numbers: it happens exactly when `(a mod 2^k) + (b mod 2^k) >= 2^k`. So each `k` is a separate counting question. Sort the remainders. Put one pointer at the smallest and one at the largest: if their sum reaches `2^k`, the largest works with every value from the left pointer on, so count them and move it down, else move the left pointer up. Columns above the largest value never carry.

## Writing The Solution

Read the input, call `bellRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-abacus-bell-carry-count-run]]

The time complexity is O(B·n·log n) and the extra space is O(n).

Common mistake: counting a carry only where both bits are 1. A 1 and an incoming carry also make a carry.

**A bit of a sum depends only on the bits below it, so look at remainders.**
