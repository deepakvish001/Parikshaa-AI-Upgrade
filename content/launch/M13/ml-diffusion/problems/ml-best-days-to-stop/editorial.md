## Problem

**Choose the stops of a walk from day `T` to day 0 in `K` jumps so that the total KL cost is least.**

```text
Input             Output
1                 2.000000000
3 1 2             3 1 0
0.9 0.8 0.5 0.2
1
```

Day 1 as the stop costs 1.5 + 0.5 = 2 and day 2 costs 2.3, so the plan is 3, 1, 0.

## Understand The Problem

- The two laws of a jump have the same variance, so only the means count.
- The clean guess is made on the day the jump starts, not where it lands.
- `K` jumps means `K + 1` days in the plan.

> **Note:** The formula holds for any data once the squared error of the clean guess is known for each day; normal data only make that error easy.

## Coming Up With The Solution

### Example 1: one jump by hand

Shares 0.5 and 0.8, one pixel with variance 1. The ratios are 1 and 4. The error left on the start day is 1 / (1 + 1) = 0.5. The cost is 0.5 * (4 - 1) * 0.5 = 0.75.

**Why this example?** It uses the short form; putting the same shares into the two given laws leads to 0.75 too.

### Brute force

Try all choices of the stops in between. For 1200 days and 100 jumps there are more of them than atoms in the world.

### Optimal

The means differ by the factor of $c$ times the error of the guess. That factor squared over the variance is just the difference of the ratios share / (1 - share). So a jump costs half that difference times the error left on day t. Now let best[k][t] be the least cost from day t to day 0 in k jumps: the minimum over s of cost(t, s) + best[k - 1][s]. Each k is one row minimum of a table. Keep the choices and read the plan back.

## Writing The Solution

Read the input, call `best_stops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K T^2 + T D) and the extra space is O(T^2).

Common mistake: Adding the best single stop again and again. A good stop for 2 jumps is often in the way of 3.

**When a bound splits into jumps, choosing the schedule is a shortest path.**
