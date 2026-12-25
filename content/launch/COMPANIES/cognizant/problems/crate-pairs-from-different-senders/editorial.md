## Problem

**Count the pairs from different senders whose total weight is a multiple of k.**

```text
Input         Output
5 10          4
3 7 17 13 7
1 1 2 2 3
```

With k = 10, remainder 3 pairs with remainder 7. Parcels of the same sender are crossed out, and the accepted pairs are the ones across two senders.

## Understand The Problem

- A pair is two positions, so equal weights still make separate pairs.
- One parcel may appear in many pairs.
- The answer can be close to 20 billion, so it needs 64 bits.

> **Note:** The weight itself is not needed after you know its remainder after dividing by k.

## Coming Up With The Solution

### Example 1: four parcels and a small k

Take k = 5, weights 1, 4, 6, 9 and senders 1, 2, 2, 1. The remainders are 1, 4, 1, 4. Parcel 4 g fits the earlier 1 g parcel from another sender. The 6 g parcel fits 4 g, but both are sender 2. The 9 g parcel fits 1 g (same sender, refused) and 6 g (accepted). Two pairs.

**Why this example?** It shows that a good total is not enough, and that the sender must be checked for each remainder.

### Brute force

Check every pair for the two conditions. It is correct, but with 200000 parcels it needs about 20 billion checks.

### Optimal

A total is a multiple of `k` exactly when the two remainders add to 0 or to `k`. So a parcel with remainder `r` needs `(k - r) % k`. Keep one map from remainder to the count of earlier parcels, and one from sender and remainder together. Add the first count and subtract the second. Then put the current parcel into both maps.

## Writing The Solution

Read the input, call `cratePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crate-pairs-from-different-sen-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking for `k - r` without taking it modulo `k`, which loses every pair of exact multiples.

**Count everything that fits, then subtract what a rule forbids.**
