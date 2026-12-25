## Problem

**How do you list the level of a tank day by day, and the record level up to each day?**

```text
Input       Output
4 5 10      5 8 10 6 0
3 6 -4 -9   5 8 10 10 10
```

The level starts at 5, becomes 8, then `8 + 6 = 14` is cut to 10, then 6, then `6 - 9` is raised to 0. The record grows to 10 and stays there.

## Understand The Problem

- The limits apply on every day, not only at the end.
- Both lists include the starting moment, so each has `n + 1` numbers.

> **Note:** water that spilled is gone and cannot be drawn later.

## Coming Up With The Solution

### Example 1: a spill that must be forgotten

Take a tank of 4 litres starting at 3, with days `+5` and `-2`. Day 1 gives 8, cut to 4. Day 2 gives `4 - 2 = 2`. If you first added everything, you would get `3 + 5 - 2 = 6` and cut it to 4, which is wrong. The record list is 3, 4, 4.

**Why this example?** the order of adding and cutting changes the answer as soon as the tank spills once.

### Brute force

Keep two variables, the level and the record, and update them in a loop with `if` lines. It is correct and takes one pass, and it is what `accumulate` does for you.

### Optimal

Write the one-day rule as a small function: `min(cap, max(0, level + change))`. Give it to `accumulate` with `initial=start`, so the starting level is the first value and every later value comes from the one before it. The record list is another running value over the levels, with the built-in `max` as the rule. Turn both into lists before returning them.

## Writing The Solution

Read the input, call `tank_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using plain running totals and cutting them afterwards; the extra litres stay hidden inside the total.

**When each value comes from the previous one, `accumulate` with your own function says it in one line.**
