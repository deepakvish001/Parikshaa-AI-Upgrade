## Problem

**Add `t × t` over every split of `n` children into teams, where `t` is the number of teams.**

```text
Input   Output
2       5
2 3     22
```

For 2 children the scores are 1 and 4, so 5. For 3 children they are 1, 4, 4, 4 and 9, so 22.

## Understand The Problem

- Teams have no names, so these are set partitions.
- The number of set partitions of n things is the Bell number B(n).
- Many queries share one table.

> **Note:** Bell numbers start 1, 1, 2, 5, 15, 52, 203 for n = 0, 1, 2, and so on.

## Coming Up With The Solution

### Example 1: adding a child

For n = 4 take B(6) = 203 and B(5) = 52. Then 203 - 2 × 52 = 99, the same as adding 1, 7 splits of score 4, 6 of score 9 and 1 of score 16.

**Why this example?** It checks the formula against a count by team numbers.

### Brute force

Listing every split stops near n = 15, where they pass a billion. A memo over children left and teams made so far works, but needs n squared states.

### Optimal

Take a split of n children with t teams. A new child joins one of t teams or makes a new one: t+1 splits of n+1 children. So B(n+1) is the sum of t+1. Add one more child: from the t splits that keep t teams come t+1 splits each, and the one with t+1 teams gives t+2. So B(n+2) is the sum of `t(t+1) + (t+2) = t·t + 2t + 2`. Subtract `2·B(n+1)`, the sum of 2t+2, and only the sum of t·t stays. Build the Bell triangle once up to the largest n plus 2 and answer each query at once. Subtract carefully modulo M.

## Writing The Solution

Read the input, call `totalScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-festival-teams-squared-s-run]]

The time complexity is O(N² + q), N the largest n and the extra space is O(N).

Common mistake: keeping the true Bell numbers, which have thousands of digits, or forgetting to make the difference non-negative.

**Adding one element turns sums over partitions into neighbouring Bell numbers.**
