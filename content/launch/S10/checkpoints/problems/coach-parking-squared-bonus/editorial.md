## Problem

**Find the expected value of the square of the number of coaches the greedy attendant parks.**

```text
Input                    Output
6 2                      499122183
100 100 50 100 100 100
```

In the second sample a coach fits only if two neighbouring bays among three are empty, with chance 3 / 8. Then exactly 1 coach fits, so the average bonus is 3 / 8.

## Understand The Problem

- `a[i]` is a percent, so the chance is `a[i] / 100` and the bay is taken with the rest.
- The attendant starts counting again after each coach, and also after each taken bay.
- The square of the average is not the average of the square.

> **Note:** A coach ends at bay i exactly when the empty stretch ending at i has a length that is a multiple of k.

## Coming Up With The Solution

### Example 1: two bays, coaches of one bay

Take 2 bays, k = 1, both empty with chance 1 / 2. X is 0, 1, 1 or 2, each with chance 1 / 4. The average of X is 1, but the average of X squared is 6 / 4.

**Why this example?** It shows that the square needs the pairs of coaches, not only the average count.

### Brute force

Try all patterns of bays and count in each one. This doubles with every bay, so it only works for tiny rows.

### Optimal

Let f[i] be the chance that a coach ends at i. The k bays up to i must be empty, and bay i - k must be taken or itself the end of a coach, so f[i] = W · (f[i-k] + q), where q is the chance that bay i - k is taken. X² equals the sum of the events plus twice the pairs. So keep g[i], the expected number of earlier coaches in the cases with a coach at i. It is W · (g[i-k] + f[i-k] + q · F), where F is the expected number of coaches before bay i - k. W is a product of a window, kept with a count of zeros.

## Writing The Solution

Read the input, call `expectedBonus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-parking-squared-bonus-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: squaring the expected count, or letting a zero stay in the running product.

**The expected square is a sum over events and over pairs of events.**
