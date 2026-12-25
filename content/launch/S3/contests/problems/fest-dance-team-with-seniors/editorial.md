## Problem

**Choose k students with at least m seniors so that the heights differ as little as possible.**

```text
Input                     Output
6 3 2                     4
157 150 160 151 156 158
JSSJSJ
```

The team 156, 157, 160 keeps the seniors 156 and 160 and skips the junior of height 158.

## Understand The Problem

- The team has exactly `k` students.
- At least `m` of them are seniors; `m` can be 0.
- Only the tallest and shortest heights decide the score.

> **Note:** The chosen students need not be neighbours in sorted order.

## Coming Up With The Solution

### Example 1: a senior far away

Sorted students are 10S, 11J, 12J, 15S with `k = 3` and `m = 2`. From 10 the second senior is 15, so the difference is 5. From 11 only one senior is left.

**Why this example?** No three neighbours contain two seniors, yet a team exists.

### Brute force

Try every team of `k` students. It is only for very small groups.

### Optimal

Sort by height and fix the shortest dancer. A tallest position `right` works when the stretch up to it has at least `k` students and at least `m` seniors, because we can then pick the team inside it. So the best `right` is the larger of `low + k - 1` and the position of the `m`-th senior from `low`. Keep a pointer on the list of senior positions; it only moves forward.

## Writing The Solution

Read the input, call `smallestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-dance-team-with-seniors-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sliding a window of exactly `k` students and rejecting it when it has too few seniors.

**Ask how far the range must reach, not which neighbours to take.**
