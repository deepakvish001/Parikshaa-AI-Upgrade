## Problem

**Add the two rain readings and print the label of the total.**

```text
Input   Output
7 5     GOOD
```

The readings are 7 and 5, so the total is 12. It is not zero, it is above 10 and it is not above 50, so the label is `GOOD`.

## Understand The Problem

- `a` is the morning rain and `b` is the new rain seen in the evening.
- The limits belong to the lower label: 10 is `LIGHT` and 50 is `GOOD`.
- Exactly one word is printed.

> **Note:** Do not label the two readings one by one. Only the total matters.

## Coming Up With The Solution

### Example 1: a day with a shower and a storm

Take 30 in the morning and 21 in the evening. The total is 51. It is not zero. It is not at most 10. It is not at most 50. So the only label left is `HEAVY`. With 20 in the evening the total would be 50 and the label `GOOD`.

**Why this example?** The total is one step past a limit, so it tests the comparison signs.

### Brute force

Count the millimetres one by one and switch the label when a limit is crossed. It works for small readings but it is far longer than needed.

### Optimal

Add first. Then check from the smallest range upward: is the total zero, is it at most 10, is it at most 50. Because the checks are in order, the second check already knows the total is not zero, and the third knows it is above 10. So each condition needs only its upper limit. What fails all of them is heavy.

## Writing The Solution

Read the input, call `dayLabel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rain-gauge-day-label-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: writing `< 10` where the statement says the range goes up to 10. Another mistake is to use separate `if` statements, which can print more than one word.

**Order the ranges and let the first true test decide.**
