## Problem

**Which pairs of one dal and one sabzi fit in the budget, in dal order?**

```text
Input       Output
2 2 50      3
toor 20     toor aloo
chana 35    toor paneer
aloo 15     chana aloo
paneer 30
```

toor costs 20, so both sabzis fit, paneer making exactly 50. chana costs 35, so only aloo fits.

## Understand The Problem

- Every dal is tried with every sabzi.
- A sum equal to the budget still fits.
- The dal decides the group, the sabzi the place inside the group.

> **Note:** the two lists need not have the same length.

## Coming Up With The Solution

### Example 1: two dals and two sabzis

Let the dals cost 5 and 9, the sabzis 4 and 7, with budget 13. The first dal gives sums 9 and 12, so both pairs are kept. The second dal gives 13 and 16, so only its first pair is kept. Three pairs come out, in that order.

**Why this example?** it has a sum exactly on the budget and one just past it.

### Brute force

Write a loop over dals, inside it a loop over sabzis, and inside that an `if` with `append`. It does the same `d * s` tests, only in more lines.

### Optimal

A comprehension may hold several `for` parts. They nest from left to right, exactly as if written one under another: `for dal, p in dals` is the outer loop and `for sabzi, q in sabzis` the inner one. The `if` comes last and can use `p` and `q`. The expression in front is a tuple, so it needs round brackets.

## Writing The Solution

Read the input, call `thali_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * s) and the extra space is O(d * s).

Common mistake: using `zip`, which walks both lists together and tries only the pairs that sit at the same position.

**Read the `for` parts of a comprehension left to right as outer to inner.**
