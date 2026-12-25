## Problem

**Among all pairs of porters from different gangs, find the k-th smallest gap in strength.**

```text
Input         Output
4 3           6
10 13 14 20
1 2 1 2
```

The four allowed pairs give the gaps 1, 3, 6 and 10, so the third one is 6.

## Understand The Problem

- A pair inside one gang never enters the list.
- Equal gaps are repeated, so `k` counts pairs, not different values.
- `-1` means there are fewer than `k` allowed pairs.

> **Note:** The number of pairs is about `n*n/2`, so the list itself is too big to build.

## Coming Up With The Solution

### Example 1: two gangs on one line

Strengths 2, 4, 9 are in gang 1 and 5 is in gang 2. For `x = 3` all pairs within 3 are (2,4), (2,5), (4,5) and nothing with 9. The pair (2,4) is inside gang 1, so 2 allowed pairs remain.

**Why this example?** It shows what must be taken away.

### Brute force

Compute every allowed gap and sort the list. With 50000 porters that is more than a billion numbers.

### Optimal

Ask a question that is easy to answer: how many allowed pairs have a gap of at most `x`? This count only grows with `x`, so the answer is the smallest `x` whose count is at least `k`. In a sorted list, two pointers count close pairs in one pass: for each value, move the left pointer until the gap is at most `x`. Do this once for all porters, then once for each gang's own sorted list, and subtract. The gang lists together hold `n` values, so one question costs `O(n)`. Binary search `x` from 0 to the largest gap. Check the total number of allowed pairs first for `-1`.

## Writing The Solution

Read the input, call `kthGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-gap-across-porter-gangs-run]]

The time complexity is O(n log n + n log V), V is the largest weight and the extra space is O(n).

Common mistake: deciding `-1` from `n*(n-1)/2` instead of the number of cross-gang pairs.

**Count the pairs you do not want the same way, and subtract.**
