## Problem

**Find the buds of day `n` under a rule that uses the two previous days and the day number.**

```text
Input           Output
5 1 2 1 1 1 0   23
```

Day 3 is 2 + 1 + 3 = 6, day 4 is 6 + 2 + 4 = 12, and day 5 is 12 + 6 + 5 = 23.

## Understand The Problem

- The input gives the first two days and the four numbers of the rule.
- The day number `d` is part of the rule, so it changes every day.
- All arithmetic is done modulo `1000000007`.

> **Note:** A matrix can only multiply and add the values it holds. It cannot know the date unless the date is one of them.

## Coming Up With The Solution

### Example 1: a rule with a fixed extra

Take day 1 = 1, day 2 = 1, p = 1, q = 1, r = 0, s = 2. Day 3 is 1 + 1 + 2 = 4, day 4 is 4 + 1 + 2 = 7.

**Why this example?** The extra 2 is added every day. It lives in the state as a 1 that never changes, multiplied by 2.

### Brute force

Apply the rule once per day. For `n` near 10^18 this needs 10^18 steps.

### Optimal

Keep the state (day d, day d-1, d, 1). The next day is `p` times the first, plus `q` times the second, plus `r` times the third, plus `r + s` times the fourth, because the new date is `d + 1`. The third value grows by the fourth, and the fourth stays. Start at day 2 and raise the matrix to the power `n - 2` by squaring.

## Writing The Solution

Read the input, call `budsOnDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rose-buds-rule-with-date-run]]

The time complexity is O(64 · log n) and the extra space is O(1).

Common mistake: putting only `s` in the last column. Then the date term is one day late.

**Whatever the rule needs tomorrow must be in the state today.**
