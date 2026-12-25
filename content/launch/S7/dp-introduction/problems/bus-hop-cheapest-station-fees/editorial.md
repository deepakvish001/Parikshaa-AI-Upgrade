## Problem

**Find the smallest total fee to travel from stand 1 to stand n.**

```text
Input         Output
6             15
4 9 2 7 6 3
```

The cheapest totals per stand are 4, 13, 6, 13, 12 and 15, so the last stand costs 15.

## Understand The Problem

- Only the stands where Arjun gets down are paid.
- Stand 1 and stand n are always paid.
- A bus moves forward by 1 or by 2 stands.

> **Note:** A cheap next stand is not always a good choice, so decide with a table and not by looking one step ahead.

## Coming Up With The Solution

### Example 1: four stands

Take fees 3, 8, 1, 2. Stand 1 costs 3. Stand 2 costs 11. Stand 3 is 1 + min(11, 3) = 4. Stand 4 is 2 + min(4, 11) = 6.

**Why this example?** Stand 2 is skipped, and the table finds this by itself.

### Brute force

Try every mix of normal and express buses. The number of journeys grows about as fast as the Fibonacci numbers, so 100000 stands are hopeless.

### Optimal

The last bus into stand i came from stand i - 1 or i - 2. Whatever happened before, you want the cheapest way to that stand. So `cost[i] = fee[i] + min(cost[i-1], cost[i-2])`. Set the first two stands by hand and go from left to right. Each stand is worked out once.

## Writing The Solution

Read the input, call `cheapestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bus-hop-cheapest-station-fees-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning the smaller of the last two cells. The journey must end at stand n, so only its cell counts.

**The best way to a place is built from the best ways to the places just before it.**
