## Problem

**Find the smallest toy code from 1 to k that does not appear in the sales.**

```text
Input     Output
4 5       3
2 1 4 2
```

The sales are 2, 1, 4 and 2. Codes 1 and 2 are there, but code 3 is not. So the answer is 3, even though code 5 is missing too.

## Understand The Problem

- `k` is how many kinds of toys the shop has.
- `sale` can repeat a code many times.
- 0 means that no kind was left unsold.

> **Note:** A code is either sold or not sold. How many times it was sold does not matter here.

## Coming Up With The Solution

### Example 1: a list with repeats and one gap

Take `k = 4` and the sales 4, 4, 1, 2. Mark 4, mark 4 again, mark 1 and mark 2. Now check: code 1 has a mark, code 2 has a mark, code 3 has none. The answer is 3.

**Why this example?** The gap is in the middle, so looking only at the largest code gives a wrong answer.

### Brute force

Try every code from 1 and search the whole list for it. With 100000 codes and 100000 sales this can take ten thousand million checks.

### Optimal

Make an array `sold` of size `k + 1`, all zeros. Read the sales once and set `sold[code]` to 1. Then walk the codes from 1 to `k` and return the first one whose box is still 0. If the loop ends, every kind was sold and the answer is 0.

## Writing The Solution

Read the input, call `firstUnsold`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-toy-code-not-sold-run]]

The time complexity is O(n + k) and the extra space is O(k).

Common mistake: stopping the check at `k - 1`, or making the array of size `k` so that code `k` has no box.

**Marking values in an array turns many searches into one look.**
