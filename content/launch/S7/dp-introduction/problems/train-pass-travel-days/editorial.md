## Problem

**Find the least money for passes that cover all the travel days.**

```text
Input           Output
6 3             17
1 4
5 9
14 22
1 2 4 5 12 30
```

Days 1 to 5 share one 5-day pass for 9, and days 12 and 30 take 1-day passes for 4 each, so 17.

## Understand The Problem

- A pass of length L from day d ends on day d + L - 1.
- Days without travel need no cover.
- A long pass may be bought even if it is partly wasted.

> **Note:** Day numbers go up to 10^9, so the table is over the travel days, not over the calendar.

## Coming Up With The Solution

### Example 1: days 1, 3 and 5 with passes of 2 days for 4 and 5 days for 7

Day 1 costs 4. On day 3, a 2-day pass covers only day 3, giving 8, while a 5-day pass covers days 1 and 3 for 7, so the cost is 7. On day 5, a 2-day pass gives 7 + 4 = 11 and a 5-day pass covers all three for 7.

**Why this example?** The best choice for the earlier days changes when a later day arrives.

### Brute force

From the first uncovered day try every kind of pass and solve the rest again. The same rest is solved very many times, so the time grows exponentially.

### Optimal

The last travel day is covered by some pass. Let that pass end on this day. It covers all travel days after `day - L`, so add its price to the answer for the days before them. Take the best over all kinds. The first covered day of each kind only moves forward, so one pointer per kind finds it.

## Writing The Solution

Read the input, call `cheapestPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:train-pass-travel-days-run]]

The time complexity is O(nk) and the extra space is O(n + k).

Common mistake: letting a pass of length L cover day d + L.

**Decide the last pass, and the rest is a shorter prefix.**
