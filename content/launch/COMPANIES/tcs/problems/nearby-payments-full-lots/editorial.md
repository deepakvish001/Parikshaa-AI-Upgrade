## Problem

**Count the close pairs of payments whose sum is divisible by `d`.**

```text
Input         Output
6 2 5         5
2 3 8 7 6 4
```

With `w = 2` each payment looks at the two before it. The pairs with sums 5, 10, 10, 15 and 10 give 5.

## Understand The Problem

- A pair needs positions at most `w` apart.
- Only remainders after dividing by `d` decide whether a sum fits.
- The answer can reach about 5 billion, more than a 32-bit number holds.

> **Note:** The distance rule is what stops you from simply counting all remainders of the whole list.

## Coming Up With The Solution

### Example 1: a partner that leaves the window

Take amounts 4, 1, 1, 6 with `w = 2` and `d = 10`. The 1s find no partner. When 6 comes, the payment 4 is three places back, so it has already been removed. The two 1s do not help 6, and the answer is 0.

**Why this example?** With `w = 3` the same list would give 1, so the removal step really matters.

### Brute force

For each payment check the `w` payments before it. With `n` and `w` both 100000 that is about 5 billion checks, far too slow.

### Optimal

Two amounts fit when their remainders add up to 0 or to `d`. So a payment with remainder `r` needs `(d - r) % d`. Keep an array `seen` of size `d` with the remainders of the last `w` payments only. At position `j`, first remove the payment at `j - w - 1`, then add `seen[need]` to the total, then put `r` in. Each step is a few operations.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearby-payments-full-lots-run]]

The time complexity is O(n + d) and the extra space is O(d).

Common mistake: forgetting the second `% d`. Then remainder 0 asks for `d`, which is not an index of the array.

**A window of counts answers "how many partners nearby" in one step.**
