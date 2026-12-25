## Problem

**Count the doses between L and R that need exactly k ampoules when neighbouring sizes are never used together.**

```text
Input    Output
2        5
1 10 2   1
1 12 3
```

Up to 10 the two-ampoule doses are 3+1, 5+1, 5+2, 8+1 and 8+2, so the first answer is 5. Up to 12 only 8+3+1 uses three.

## Understand The Problem

- The sizes are 1, 2, 3, 5, 8, 13, and so on.
- Each dose has one allowed set of sizes, so counting sets is counting doses.
- `L` and `R` can be 10^15, about 72 sizes.

> **Note:** The answer for L to R is the count up to R minus the count up to L - 1.

## Coming Up With The Solution

### Example 1: doses up to 7 with two ampoules

For N = 7 and k = 2 the largest size is 5. Skipping 5 leaves two picks from 1, 2, 3: only 3+1. Taking 5 leaves 2 millilitres and one pick: 5+1, and then 5+2 itself. The count is 3.

**Why this example?** It shows both kinds of doses: those that skip a size of N and those that keep it.

### Brute force

Split each dose from L to R into sizes one by one. A range can hold 10^15 doses, so this cannot finish.

### Optimal

Read the sizes like digits from the top. Let N use size number i. Any dose that agrees with N above i and skips size i is smaller than N, and its remaining parts are any picks from sizes 0 to i-1 with no two neighbours. That number is ways[i][need] = ways[i-1][need] + ways[i-2][need-1], where the first term skips the last size and the second takes it. Then take size i, lower need by one and jump two sizes down. If need reaches 0, the taken set itself is one more dose.

## Writing The Solution

Read the input, call `countDoses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-ampoule-doses-exact-pack-run]]

The time complexity is O(t · log R) and the extra space is O(log^2 R).

Common mistake: Counting it only when nothing of N is left. The taken set is a valid smaller dose even then.

**Count numbers up to N by walking its digits and counting all completions each time you go lower.**
