## Problem

**Count pairs of cartons whose total divides by k and whose suppliers differ.**

```text
Input       Output
5 5         2
3 7 2 8 5
1 2 1 1 2
```

The totals 3 + 7 = 10 and 7 + 8 = 15 divide by 5 and mix suppliers 1 and 2. The other good totals use two cartons of supplier 1, so they do not count.

## Understand The Problem

- `units[i]` decides whether a total fills full crates of size `k`.
- `supplier[i]` can block a pair whose total is fine.
- The answer can pass 2^31, so keep it in a 64-bit number.

> **Note:** Only the remainder of a carton after division by `k` matters for the total.

## Coming Up With The Solution

### Example 1: equal cartons with mixed suppliers

Take `k = 6`, six cartons of 3 bars, and suppliers 1, 1, 1, 2, 2, 3. Every pair has total 6. There are 15 pairs in all. Supplier 1 has 3 pairs inside itself, supplier 2 has 1. So 15 - 3 - 1 = 11 pairs can be merged.

**Why this example?** Every total is fine here, so only the supplier rule changes the answer. It shows exactly what must be taken away.

### Brute force

Test every pair for both rules. With 80000 cartons this is about 3 billion checks, far over the limit.

### Optimal

Let `r` be the remainder of the current carton. A partner needs remainder `(k - r) % k`, and the second `% k` sends 0 to 0. Keep one map that counts earlier cartons by remainder, and another by (remainder, supplier). The first count minus the second is the number of good earlier partners. Add it, then put the current carton into both maps. Asking before adding means that a carton never pairs with itself and no pair is counted twice.

## Writing The Solution

Read the input, call `mergeablePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:return-cartons-two-supplier-pa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Looking for `k - r` without the second `% k`. Then cartons with remainder 0 never find each other.

**Count all partners, then take away the forbidden ones.**
