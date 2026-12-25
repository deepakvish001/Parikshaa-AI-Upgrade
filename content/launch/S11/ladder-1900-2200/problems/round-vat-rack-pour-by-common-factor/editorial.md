## Problem

**Add litres to all vats of one gcd class and report prefix totals.**

```text
Input   Output
6 4     7
1 1 5   12
1 3 2
2 4
2 6
```

With `N = 6`, class 1 is vats 1 and 5, class 3 is vat 3. After the two pours vats 1 to 4 hold 5 + 2 = 7, and vats 1 to 6 hold 12.

## Understand The Problem

- A class is all vats with the same `gcd(x, N)`.
- A pour touches one class only, not all multiples of `g`.
- A query asks for the first `r` vats.

> **Note:** The rack can have 10^12 vats, so only the divisors of `N` can be stored.

## Coming Up With The Solution

### Example 1: a rack of 12 vats

Take `N = 12`, class 2. The vats with `gcd(x, 12) = 2` are 2 and 10. With `g = 2`, `N/g = 6`, the Mobius sum for `r = 12` is `floor(12/2) - floor(12/4) - floor(12/6) + floor(12/12) = 6 - 3 - 2 + 1 = 2`, which matches.

**Why this example?** It checks the formula by hand before using it.

### Brute force

Keep all `N` vats and update them one by one. It is impossible for `N` near 10^12.

### Optimal

The count of `x ≤ r` with `gcd(x, N) = g` is the sum of `mu(d) · floor(r / (g·d))` over `d` dividing `N/g`. So a pour of `v` adds `v · mu(d)` to a weight `W[g·d]`. Only squarefree `d` have `mu(d) ≠ 0`, so at most `2^11` places change. A query is the sum of `W[h] · floor(r/h)` over the at most 6720 divisors.

## Writing The Solution

Read the input, call `rackTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-vat-rack-pour-by-common-run]]

The time complexity is O(sqrt(N) + q · D) and the extra space is O(D).

Common mistake: recomputing the sum for every old pour at each query, or forgetting to reduce the quotient before multiplying.

**Move the inclusion-exclusion into stored weights, so updates and queries both stay cheap.**
