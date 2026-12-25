## Problem

**Count the sets of crates whose weight is at most the limit and whose fare is at least the target.**

```text
Input   Output
4 5 4   2
2 3
3 2
4 5
7 1
```

Crate 3 alone and crates 1 and 2 together are the only sets that are light enough and pay enough, so the answer is 2.

## Understand The Problem

- A set is described by which crates are in it, so equal crates still give different sets.
- Both rules include equality.
- The answer can be 2^32, so keep it in a 64-bit type.

> **Note:** A table over weights is impossible, because weights go up to a billion. A table over all sets is too large for 32 crates.

## Coming Up With The Solution

### Example 1: two small halves

Say the left half gives sets (0,0) and (3,4), and the right half gives (0,0), (2,5) and (6,1), with limit 5 and target 4. The left set (3,4) has room 2: the right sets (0,0) and (2,5) fit and both pay enough, so 2 pairs. The set (0,0) has room 5: two fit, and only (2,5) pays 4. The total is 3.

**Why this example?** It shows that one limit is handled by the order, and the other by counting.

### Brute force

Try all 2^32 sets and add up each one. That is about 4 billion sets, far beyond one second.

### Optimal

Split the crates into two halves of at most 16 and list every set of each half. A full set is one left set plus one right set. Sort the right sets by weight. Take the left sets from heaviest to lightest, so the room limit - weight only grows, and each right set is added once. A Fenwick tree over the sorted right fares holds the added sets. Ask how many of them have a fare of at least target minus the left fare.

## Writing The Solution

Read the input, call `countLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-crates-light-enough-pa-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: keeping only the best fare among the sets that fit. That tells whether some pair works, not how many.

**Two halves plus one sort turns 4 billion sets into a few million steps.**
