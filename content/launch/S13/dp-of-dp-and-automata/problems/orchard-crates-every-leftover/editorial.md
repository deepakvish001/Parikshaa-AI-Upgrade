## Problem

**Count the rows of n baskets from which every leftover 0 to m − 1 can be made.**

```text
Input   Output
4 3 2   4
1 2 7
```

Crates hold 4 fruits and the row has 2 baskets. Only the pairs 1, 2 and 2, 7 give all leftovers. Each stands in two orders, so 4.

## Understand The Problem

- A size matters only modulo `m`, but types with equal remainders are still different types.
- The empty choice is allowed, so leftover 0 is always possible.
- `n` goes up to 10^18.

> **Note:** The state after some baskets is the set of possible leftovers. It starts as {0} and never loses a member.

## Coming Up With The Solution

### Example 1: two types, crates of 3

Take m = 3 and sizes 1 and 3. The set {0} waits on size 3 and becomes {0, 1} on size 1. This again waits on size 3 and becomes the full set on size 1. So a row is flexible when it has at least two baskets of size 1: for n = 3 that is 3 + 1 = 4 rows.

**Why this example?** The row waits at two different sets with the same weight 1, so this root counts twice.

### Brute force

Trying all k^n rows is hopeless. Even adding baskets one at a time to the thousands of sets needs 10^18 rounds.

### Optimal

A set S stays the same on size w exactly when S moved by w is S. Such moves form a subgroup of the remainders, one for each divisor h of m, and the number of types in it is the waiting weight. Along one row the sets with this subgroup have different sizes, all multiples of h, so there are at most m/h of them. So the answers satisfy the recurrence whose polynomial is the product of (x − weight)^(m/h), of order σ(m) ≤ 42. Compute that many first terms with the DP over sets, then x^n modulo the polynomial.

## Writing The Solution

Read the input, call `flexibleRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-crates-every-leftover-run]]

The time complexity is O(σ(m) · S · m + σ(m)² · log n), S is the number of reachable sets (under 6000), σ(m) the sum of the divisors of m and the extra space is O(S · m).

Common mistake: taking every weight as a simple root. The first few terms still look right, and long rows go wrong.

**If states only move forward, the loops alone decide the recurrence.**
