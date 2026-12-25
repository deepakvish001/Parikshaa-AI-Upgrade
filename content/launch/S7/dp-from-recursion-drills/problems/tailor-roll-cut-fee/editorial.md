## Problem

**Find the most money from cutting the whole roll, after paying f for every cut.**

```text
Input   Output
5 3 2   14
2 7 9
```

Pieces of 2 and 3 metres earn 16, and the single cut costs 2, so 14 remains.

## Understand The Problem

- `price[len]` is what one piece of that length earns.
- Lengths above k cannot be sold.
- The answer can be negative, because the whole roll must be used.

> **Note:** State: the metres left. Transition: choose the first piece; pay one fee if cloth remains. Base case: the rest is sold as one piece.

## Coming Up With The Solution

### Example 1: a roll of four metres

Let k = 2, the prices 3 and 8, and f = 1. best(1) = 3. best(2) = max(8, 3 − 1 + 3) = 8. best(3) = max(3 − 1 + 8, 8 − 1 + 3) = 10. best(4) = max(3 − 1 + 10, 8 − 1 + 8) = 15.

**Why this example?** Two pieces of 2 metres win here, and the fee decides how much the smaller pieces lose.

### Brute force

Recurse on the first piece and solve the rest again every time. The number of ways to split 2000 metres is astronomically large.

### Optimal

Only the number of metres left matters, so there are n different states. Compute best[x] from 1 upwards: either sell x as one piece, or take a first piece shorter than x, pay one fee, and add best[x − len], which is already known. That is at most 2000 × 100 steps.

## Writing The Solution

Read the input, call `bestCloth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-roll-cut-fee-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: charging a fee for the last piece too, or starting a maximum at 0 and losing negative answers.

**One choice for the first piece, one smaller state for the rest.**
