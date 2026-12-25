## Problem

**For each set find the best weighted union with another set, and the number of others that reach it.**

```text
Input     Output
4 2       8 2
5 3       8 1
1 2 2 0   8 1
          5 1
```

Satellite 1 can only gain band 1, worth 3, and two satellites have it, so it prints 8 and 2.

## Understand The Problem

- A score is the worth of `a_i` plus the worth of the bands of `a_j` that `a_i` lacks.
- The count is over satellites, not over different sets.
- Every satellite has at least one partner.

> **Note:** Let `C` be the bands satellite `i` lacks. We need the maximum of worth(a_j ∩ C) over all j, and its count.

## Coming Up With The Solution

### Example 1: two ways to the same best

Bands are worth 2, 1 and 1. A satellite with nothing sees partners with set 1 (worth 2) and set 6 (worth 1 + 1 = 2). Both reach 2, so both are counted, though neither contains the other.

**Why this example?** Looking only for the best covered set and counting its supersets would miss this or count twice.

### Brute force

Try all partners for all satellites. That is 1.6 billion pairs.

### Optimal

Keep for every index the pair (best, count), at first (0, number of satellites with that set). Handle the bits one by one. Before the step, bit `b` of an index is the satellite's bit; after it, it is the query's bit. A query without the band merges both halves unchanged. A query with the band merges them after adding `w_b` to the half that has it. Merging keeps the larger value and adds counts on equality. No satellite enters an index twice, so counts are exact. Read index `C`; if the best is 0, satellite `i` was counted itself, so subtract 1.

## Writing The Solution

Read the input, call `partners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:partner-dish-for-every-satelli-run]]

The time complexity is O(n + m · 2^m) and the extra space is O(2^m).

Common mistake: using the submask maximum with counts, which counts a satellite many times.

**A bit-by-bit transform works whenever each element reaches each query once.**
