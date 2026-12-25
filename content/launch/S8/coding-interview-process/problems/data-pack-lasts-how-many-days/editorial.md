## Problem

**For each pack and start day, count the days in a row that the pack pays for in full.**

```text
Input       Output
5 3         3
4 2 5 1 3   2
1 11        0
3 6
3 4
```

The first check covers 4 + 2 + 5 = 11 MB, so three days. The second covers 5 + 1 = 6 MB, so two days. The third pack is smaller than day 3 itself, so it covers none.

## Understand The Problem

- `used[i]` is the forecast for one day, and it is always at least 1.
- A check does not change anything for the next check.
- The count stops at day `n`, even if data is left.

> **Note:** This is a common interview follow-up. The first question is one check; then the interviewer asks what you would change for thousands of checks. Say the cost of the simple loop first, then improve it.

## Coming Up With The Solution

### Example 1: one start, two packs

Take the days 3, 3, 8, 2. The running totals are 0, 3, 6, 14, 16. A pack of 9 from day 2 may reach total 3 + 9 = 12. The last total within 12 is 6, after day 2, so one day is covered. A pack of 13 may reach 16, so days 2, 3 and 4 are covered.

**Why this example?** The two packs differ by only 4 MB, but the big day decides the answer.

### Brute force

For every check, walk day by day and subtract. One check can take 50000 steps, and 20000 checks give a billion steps.

### Optimal

All use is positive, so the running totals only increase. Build them once. A check from day `l` with `x` MB allows any day whose total is at most `total[l-1] + x`. Binary search finds the last such day, and the answer is its number minus `l - 1`.

## Writing The Solution

Read the input, call `daysCovered`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:data-pack-lasts-how-many-days-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: storing totals in a 32-bit integer. The sum can reach 5 · 10^10.

**Many range questions on fixed data: prepare once, then answer fast.**
