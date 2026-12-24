## Problem

**Find the most joy when every stretch of w days holds at most r days off.**

```text
Input     Output
4 3 1     12
5 9 4 7
```

With 3-day stretches and one day off each, days 1 and 4 are far enough apart and give 12.

## Understand The Problem

- `joy[i]` counts only on a day off.
- The rule is checked on every stretch of `w` days, not just separate blocks.
- `r` can be 0, then the answer is 0.

> **Note:** Only the last few days can ever share a stretch with today, and `w` is small.

## Coming Up With The Solution

### Example 1: greed against patience

With w 3, r 1 and joy 8, 0, 0, 9, 8, days 1 and 4 give 17, while days 1 and 5 give only 16. So the last 8 is the one to drop.

**Why this example?** It shows that every choice must be compared through its effect on later days.

### Brute force

Try each set of days off and check all stretches. There are 2 to the power n sets.

### Optimal

The state is a mask of the last w-1 days, with bit 1 for a day off. For today, you can always study: shift the mask and add 0. You can take the day off only if the mask has fewer than `r` ones: shift and add 1, and add `joy[i]`. Keep the best joy for every mask. There are at most 512 masks and 2000 days.

## Writing The Solution

Read the input, call `bestBreaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rest-days-window-rule-run]]

The time complexity is O(n · 2^w) and the extra space is O(2^w).

Common mistake: checking only blocks `1..w`, `w+1..2w`. A stretch that crosses a border can break the rule.

**A rule on the last w days means the state is the last w-1 choices.**
