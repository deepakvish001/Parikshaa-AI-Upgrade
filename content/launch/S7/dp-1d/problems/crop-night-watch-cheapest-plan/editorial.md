## Problem

**Find the cheapest way to guard the field so that two nights in a row are never empty.**

```text
Input       Output
5           5
5 2 8 3 9
```

Guarding nights 2 and 4 costs 2 + 3 = 5. Nights 1, 3 and 5 are empty, but no two of them are next to each other.

## Understand The Problem

- `cost[i]` is the price of the guard on night `i`.
- You choose any set of nights.
- One empty night alone is fine. Two together are not.

> **Note:** The last night itself may stay empty. Then the night before it must be guarded.

## Coming Up With The Solution

### Example 1: a cheap night between costly ones

Take costs 4, 4, 1, 4. Guarding night 1 costs 4. Night 2 costs 4 + 0 = 4. Night 3 costs 1 + 4 = 5. Night 4 costs 4 + 4 = 8. The answer is min(5, 8) = 5.

**Why this example?** It shows that the best plan does not always end on the last night, so the final step must look at two values.

### Brute force

Try every set of nights, throw away the sets with a gap of two, and keep the cheapest. There are 2^n sets, which is hopeless for 100000 nights.

### Optimal

Think about one guarded night `i`. The guard before it must be on night `i - 1` or `i - 2`, otherwise two nights in between stay empty. So the cheapest plan ending at night `i` is its cost plus the smaller of those two totals. Start both totals at 0, since nothing is needed before the first night. At the end the last guard is on night `n` or `n - 1`, so take the smaller one. Only two numbers are kept.

## Writing The Solution

Read the input, call `cheapestWatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crop-night-watch-cheapest-plan-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning only the total for the last night, or guarding every second night without comparing other plans.

**Ask where the previous chosen item can be, and the formula appears.**
