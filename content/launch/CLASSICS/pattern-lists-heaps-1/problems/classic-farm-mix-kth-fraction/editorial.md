## Problem

**Find the k-th smallest fraction made of a smaller can size over a larger one.**

```text
Input     Output
4 3       2 5
1 2 3 5
```

The six mixes in order are 1/5, 1/3, 2/5, 1/2, 3/5 and 2/3. The third is 2/5, so we print 2 and 5.

## Understand The Problem

- The list is sorted and starts with 1; the rest are primes, so no two fractions are equal.
- The oil can is always the earlier one in the list.
- There can be about 12000000 pairs, but k is at most 200000.

> **Note:** With the oil can fixed, a larger water can gives a weaker mix. So each oil can has its own sorted row, and the row starts at the largest water can.

## Coming Up With The Solution

### Example 1: four cans, a later place

Take cans 1, 3, 7, 11. The heap starts with 1/11, 3/11 and 7/11. Take 1/11 and add 1/7. Take 1/7 and add 1/3. Now the top is 3/11, so with k = 3 the answer is 3 and 11.

**Why this example?** The third mix comes from a different row than the first two, so one row is not enough.

### Brute force

Make all n(n-1)/2 fractions and sort them. With 5000 cans that is about 12500000 fractions, which costs far too much time and memory just to read one of the first 200000.

### Optimal

Think of n sorted rows. A min-heap holds the next unused fraction of each row. Pop the smallest k - 1 times; after each pop push the next fraction of the same row. The top is then the k-th. Only the heap of at most n entries is stored.

## Writing The Solution

Read the input, call `kthFraction`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-mix-kth-fraction-run]]

The time complexity is O((n + k) log n) and the extra space is O(n).

Common mistake: stopping a row too early, so the pair of neighbouring cans never enters the heap. Also comparing with a small floating type: large primes give fractions that differ only far after the decimal point.

**Many sorted rows and the k-th value overall means a heap with one entry per row.**
