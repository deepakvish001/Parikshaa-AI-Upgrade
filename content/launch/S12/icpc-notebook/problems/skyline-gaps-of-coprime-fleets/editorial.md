## Problem

**Sum tallest minus shortest mast over every group of two or more boats whose teeth counts have gcd 1.**

```text
Input   Output
3       12
2 5
3 9
6 1
```

With teeth 2, 3, 6, boats 1 and 3 share the factor 2 and boats 2 and 3 share 3. The other two groups have gaps 4 and 8, so the answer is 12.

## Understand The Problem

- The gcd condition uses only the teeth, the gap uses only the masts.
- A group of one boat has no gap, so it adds nothing anyway.
- The answer is taken modulo 998244353.

> **Note:** A group has gcd divisible by d exactly when every teeth count is a multiple of d.

## Coming Up With The Solution

### Example 1: two numbers that share a factor

Take teeth 2, 4, 3 with masts 1, 6, 4. For d = 1 all groups count and their gaps add up to 5 + 3 + 2 + 5 = 15. For d = 2 only boats 1 and 2 count, gap 5. For d = 3 there is one boat, gap 0. The answer is 15 - 5 = 10.

**Why this example?** It shows how one Mobius step removes exactly the groups that share a factor.

### Brute force

Try every subset and compute its gcd and gap. With 50000 boats there are far too many subsets.

### Optimal

Let f(d) be the sum of gaps over groups made only of boats whose teeth d divides. Sorted by mast, the boat at place i of m is the tallest in `2^i - 1` groups and the shortest in `2^(m-1-i) - 1`, so f(d) is the sum of `h · (2^i - 2^(m-1-i))`. The answer is the sum of `mu(d) · f(d)`. Sort once, then add each boat to the lists of its square-free divisors, so every list is already sorted.

## Writing The Solution

Read the input, call `mastGapSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:skyline-gaps-of-coprime-fleets-run]]

The time complexity is O(n log n + total number of divisors) and the extra space is O(total number of divisors).

Common mistake: sorting the boats by teeth, or forgetting that the total can go negative before the last remainder.

**Split the two conditions: Mobius handles the gcd, contribution handles max minus min.**
