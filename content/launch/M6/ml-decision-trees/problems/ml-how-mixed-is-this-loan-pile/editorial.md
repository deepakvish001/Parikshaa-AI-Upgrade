## Problem

**Give three numbers for one pile: entropy and Gini for its results, and variance for its amounts.**

```text
Input                     Output
2                         1.000000 0.500000 50.000000
3 4                       0.811278 0.375000 2.000000
4 0 4
10.00 20.00 20.00 30.00
2 3
1 3
5.00 5.00 8.00
```

Two results have a share of one half each. Each adds half a bit to the entropy, so it is 1, and the Gini number is 1 - 0.25 - 0.25 = 0.5.

## Understand The Problem

- Zero means that the pile is pure: every file has the same result, or every amount is the same.
- Entropy is counted in bits, so the logarithm has base 2.
- An empty result is part of the input but not part of the pile.

> **Note:** A decision tree asks questions that make these numbers fall. Entropy and Gini almost always like the same questions; Gini is a little cheaper because it has no logarithm.

## Coming Up With The Solution

### Example 1: a pile of eight files

Counts 6, 2, 0 give shares 0.75, 0.25 and 0. Entropy is 0.75 times 0.415 plus 0.25 times 2, which is 0.811. Gini is 1 - 0.5625 - 0.0625 = 0.375.

**Why this example?** The third result is empty, and it must change nothing.

### Brute force

Two loops, one over the counts and one over the amounts, with an `if` for the empty results. The cost is small, but each step is a slow Python step.

### Optimal

Divide the whole array of counts by its sum. Pick the shares above 0 with a mask and sum share times logarithm of one over share. The squares may use all shares. For the amounts subtract the mean, square, and take the mean: this divides by the number of amounts, as asked.

## Writing The Solution

Read the input, call `how_mixed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + m) and the extra space is O(k + m).

Common mistake: Hoping that 0 times the logarithm of 0 becomes 0. The computer says minus infinity, then nan, and nan spreads into the whole sum.

**Mask the empty results first, and one short line works for every pile.**
