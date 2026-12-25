## Problem

**Find the longest run of days that all share one dish, and that dish.**

```text
Input     Output
4         3 2
3 7 6 4
```

Dish 1 is on days 1 and 2, dish 2 on days 1 to 3 and dish 3 on days 2 to 4. The longest run is 3 days, reached by dishes 2 and 3, so the answer is 3 2.

## Understand The Problem

- Bit j - 1 of a day's number tells whether dish j was taken.
- One dish must cover the whole stretch; sharing between neighbours is not enough.
- A day with 0 can be in no loyal stretch.

> **Note:** The question "is some dish on every day?" can be asked for one dish at a time.

## Coming Up With The Solution

### Example 1: a dish that starts early

Take the numbers 1, 3, 2, 2. Dish 1 is on days 1 and 2: run 2. Dish 2 is on days 2, 3 and 4: run 3. The answer is 3 2. A running AND that restarts on day 3 would forget that dish 2 began on day 2.

**Why this example?** It is the case where cutting the stretch at the failing day loses an earlier start.

### Brute force

Start at every day and extend while the AND of the numbers is not 0. This is about n² steps.

### Optimal

The AND of a stretch is not 0 exactly when at least one bit is on in all its numbers. So the longest loyal stretch is the longest run of some single bit. For each of the 20 bits, walk through the days with a counter: add 1 when the bit is on, else reset to 0. Update the best only when the counter is strictly larger; because the bits are tried from dish 1 upwards, ties go to the smallest dish by themselves.

## Writing The Solution

Read the input, call `longestLoyalty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-card-same-dish-every-day-run]]

The time complexity is O(20 · n) and the extra space is O(1).

Common mistake: keeping one running AND and restarting it at the current day when it turns 0.

**When a condition is about bits, look at one bit at a time.**
