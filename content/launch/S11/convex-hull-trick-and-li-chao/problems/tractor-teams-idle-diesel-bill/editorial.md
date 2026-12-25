## Problem

**Split the tractors into teams of at least `k` and pay the smallest total.**

```text
Input            Output
5 2 10           25
30 12 14 31 13
```

Sorted, the values are 12, 13, 14, 30, 31. The cut goes between 14 and 30, giving `14 + 11 = 25`.

## Understand The Problem

- A team is any set of at least `k` tractors, not only neighbours in the input.
- Only the weakest and the strongest tractor of a team matter for its cost.
- A fee of 0 makes small teams cheap, and a large fee makes big teams cheap.

> **Note:** Do not assume that a team never needs `2k` or more tractors: with a large fee one big team wins.

## Coming Up With The Solution

### Example 1: a gap that is worth paying a second fee for

Take 1, 2, 10, 11 with `k = 2` and fee 5. One team costs `5 + 100`. Two teams cost `6 + 6 = 12`.

**Why this example?** The gap of 8 inside one team costs far more than another fee.

### Brute force

Try every possible set of teams. The number of ways grows faster than `2^n`, so it works only for about 12 tractors. A DP over all cuts after sorting is still `O(n^2)`.

### Optimal

Sort the horsepowers. If two teams overlap or one lies inside the other, give the smallest tractors to one and the rest to the other with the same sizes: the two ranges never cost more. So teams are blocks. Then `dp[i] = fee + min(dp[j] + (a[i] - a[j+1])^2)` for `j ≤ i - k`. Written out, the term for `j` is a line in `a[i]` with slope `-2 a[j+1]`. Slopes fall and queries rise, so a deque holds the useful lines. Line `j` joins when `i` reaches `j + k`, and only if `j` itself can be split, that is `j = 0` or `j ≥ k`.

## Writing The Solution

Read the input, call `teamCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tractor-teams-idle-diesel-bill-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Comparing crossings in 64 bits or in `double`. The products reach about 10^27.

**Sort first, prove the groups are blocks, and then the cut DP is a set of lines.**
