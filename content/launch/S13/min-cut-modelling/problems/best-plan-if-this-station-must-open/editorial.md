## Problem

**For every station, find the best plan that opens it.**

```text
Input          Output
5 2            5 5 2 3 5
6 -4 -1 -2 3
1 2
3 4
```

The best free plan is worth 5. Stations 1, 2 and 5 are in it, so their answers are 5. Station 3 brings station 4 with it and loses 3 in all. Station 4 alone loses 2.

## Understand The Problem

- A plan must hold everything its stations need, directly or through other stations.
- The questions are independent: each one starts from the full list again.
- The answer for a station in the best free plan is that plan's value.

> **Note:** Forcing a station can only lower the value, never raise it.

## Coming Up With The Solution

### Example 1: two earners that wait for one costly station

Values are 5, -8 and 1, and stations 1 and 3 both need station 2. The best free plan is empty, with value 0. If station 2 is forced, stations 1 and 3 cost nothing more, so both open: -8 + 5 + 1 = -2. All three answers are -2.

**Why this example?** Adding only station 2 to the empty plan would give -8, which is wrong.

### Brute force

All sets are `2^n`. One flow from zero per station is right but repeats the same large work 600 times.

### Optimal

Earners hang on the source, losers on the sink, and each condition is an unlimited edge. The best free value is the sum of gains minus the maximum flow. Forcing station `i` adds an unlimited edge from the source to `i`. The old flow is still legal, so only the flow from `i` to the sink in the leftover network is new. Subtract it and restore the capacities.

## Writing The Solution

Read the input, call `forcedPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-plan-if-this-station-must-run]]

The time complexity is one full flow, then for each station only its extra flow and the extra space is O(n + m).

Common mistake: not restoring the network, so one question changes the next.

**When a network only grows, keep its flow and add the difference.**
