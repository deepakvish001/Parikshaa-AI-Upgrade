## Problem

**Cut the commits into releases of at most `k` to maximise clean modules minus `p` per release.**

```text
Input       Output
5 3 1       3
1 2 1 3 2
```

The plan `1 2 | 1 3 2` has 5 clean modules and 2 releases, so 5 - 2 = 3.

## Understand The Problem

- A release is a run of commits in order.
- A module counts only if it appears exactly once in that run.
- A negative answer is allowed.

> **Note:** The same module can earn a point in several releases.

## Coming Up With The Solution

### Example 1: one module used three times

Take commits `7 7 7`. After the third, the release may start at cut 0, 1 or 2. It holds 7 three, two or one times, so only cut 2 counts the module. From cut 1 the point was already removed by the second use.

**Why this example?** It shows that each new use changes only two ranges of cuts.

### Brute force

For each end i walk back up to k commits, counting. This is O(n · k), about 800 million steps.

### Optimal

Let dp[i] be the best score of the first i commits, so dp[i] = max over j of dp[j] + clean(j, i) - p. Keep dp[j] + clean(j, i) in a segment tree indexed by j. When commit i arrives and its module was last used at r and before that at q, the cuts from r to i-1 now see the module once, so add 1. The cuts from q to r-1 now see it twice, so subtract 1. Earlier cuts already saw two or more uses. Query the maximum over the last k cuts, subtract p, and insert dp[i] at position i.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:release-plan-clean-module-scor-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Subtracting from all cuts before r. A third use would then remove the same module twice.

**Move the right end, and update only the cut points whose value changes.**
