## Problem

**Find the k-th largest gcd over all pairs of one rail from each rack.**

```text
Input   Output
2 2 2   4
6 4     2
3 8
1 3
```

The cuts in order are 4, 3, 2, 1, so k = 1 gives 4 and k = 3 gives 2.

## Understand The Problem

- Every pair is counted, even if lengths repeat.
- The cut is the gcd of the two lengths.
- There are many queries on the same racks.

> **Note:** The number of pairs can be 2.5 billion, so counts need 64 bits.

## Coming Up With The Solution

### Example 1: racks of equal rails

Take A = 6, 6 and B = 4. Both pairs have gcd 2. So k = 1 and k = 2 both give 2.

**Why this example?** Repeated lengths must be counted as separate pairs.

### Brute force

Compute all n · m gcds and sort them. That is 2.5 billion values, far too much.

### Optimal

Count how many rails of each rack are divisible by `d`. Their product is the number of pairs whose gcd is a multiple of `d`. Go `d` from large to small and subtract the exact counts of `2d`, `3d` and so on; what remains is the exact count for `d`. Keep the running total of pairs with gcd at least `d`. The answer for `k` is the largest `d` whose total is at least `k`, found by binary search.

## Writing The Solution

Read the input, call `kthLargest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-kth-largest-gcd-two-rack-run]]

The time complexity is O(V log V + q log V) and the extra space is O(V).

Common mistake: multiplying the two counts in 32-bit integers.

**Count "multiple of d" first, then peel off the larger multiples to get "exactly d".**
