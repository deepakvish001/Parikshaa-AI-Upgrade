## Problem

**Find the least money for passes that cover all the travel days.**

```text
Input          Output
6 3 10 25      16
1 2 4 6 9 40
```

The first four days share one weekly pass for 10, and days 9 and 40 take single passes for 3 each, so 16.

## Understand The Problem

- A 7-day pass from day d ends on day d + 6.
- Days without travel need no cover.
- A long pass may be bought even if it is partly wasted.

> **Note:** Day numbers go up to 10^9, so the table is over the travel days, not over the calendar.

## Coming Up With The Solution

### Example 1: days 1, 3 and 5

Take prices 4, 9 and 30. Day 1 costs 4. Day 3 costs min(8, 9, 30) = 8. Day 5 costs min(12, 9, 30) = 9, with one weekly pass.

**Why this example?** The best choice for the earlier days changes when a later day arrives.

### Brute force

From the first uncovered day try all three passes and solve the rest again. The same rest is solved very many times, so the time grows exponentially.

### Optimal

The last travel day is covered by some pass. Let that pass end on this day. It covers all travel days after `day - L`, so add its price to the answer for the days before them. Take the best of three. The first covered day only moves forward, so two pointers find it.

## Writing The Solution

Read the input, call `cheapestPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:train-pass-travel-days-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a 7-day pass cover day d + 7.

**Decide the last pass, and the rest is a shorter prefix.**
