## Problem

**Count the ways to cut the chapters into blocks whose page totals never go down.**

```text
Input     Output
4         5
2 1 3 4
```

The page totals of the good cuttings are [10], [2,8], [3,7], [3,3,4] and [2,4,4]. That makes 5.

## Understand The Problem

- A volume is a block of neighbouring chapters.
- Only the page total of a volume matters for the rule.
- Equal totals next to each other are allowed.

> **Note:** The rule compares neighbouring volumes only, so the state needs the last volume and nothing older.

## Coming Up With The Solution

### Example 1: three equal chapters

Take chapters 2, 2, 2. One volume of 6 pages works. Cuts 2 then 4 work. Cuts 4 then 2 do not. Three volumes of 2 work. So there are 3 ways.

**Why this example?** It shows that equal neighbours are allowed and that a thinner later volume is not.

### Brute force

Try every set of cut places and check the totals. There are 2 to the power n - 1 sets, which is hopeless for 2000 chapters.

### Optimal

Let `dp[j][i]` count the ways in which the last volume is chapters `j + 1` to `i`. The volume before is chapters `k + 1` to `j`, and it may not be heavier, so with running sums `S` we need `S[k] >= 2 * S[j] - S[i]`. For a fixed `j`, the right side gets smaller as `i` grows, so the valid `k` form a suffix that only extends. Move a pointer down from `j` and add `dp[k][j]` as it passes. Each `j` then costs O(n). The answer is the sum of `dp[j][n]`.

## Writing The Solution

Read the input, call `countSplits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:binding-volumes-never-thinner-run]]

The time complexity is O(n · n) and the extra space is O(n · n).

Common mistake: keeping only one best count per end position, or using a strict comparison.

**When the allowed previous states only grow as you move on, keep a pointer and a running sum.**
