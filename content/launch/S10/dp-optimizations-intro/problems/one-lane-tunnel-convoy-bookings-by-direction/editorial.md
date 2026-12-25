## Problem

**Accept bookings that do not clash, with an extra wait when the direction changes, for the largest pay.**

```text
Input       Output
4 3         12
0 4 5 0
4 8 4 0
5 9 6 1
11 14 3 0
```

Three uphill convoys follow each other and give 12. The downhill one cannot join them because it starts too soon.

## Understand The Problem

- Each booking is taken at its own times or refused.
- The wait of `gap` minutes applies only between convoys of different directions.
- Only neighbours in the plan need checking: farther convoys end even earlier.

> **Note:** One sorted list is not enough, because the latest allowed end time differs between the two directions.

## Coming Up With The Solution

### Example 1: two allowed times for one booking

Let gap be 4 and a new downhill booking start at minute 20. A downhill convoy may come before it if it ended at minute 20 or earlier. An uphill convoy must have ended at minute 16 or earlier. So one booking asks two different questions.

**Why this example?** It shows why the plans are stored separately by direction.

### Brute force

Sort by end time and compare each booking with all earlier ones. With 30000 bookings this is about 450 million pairs.

### Optimal

Go through the bookings by end time. For each direction keep a list of end times and, next to it, the best total seen up to that entry. For a booking, binary search its own direction with start and the other direction with start − gap. The larger of the two totals plus the pay is its total. Append it to its own list. Every booking that could come before it ends no later than its start, so it has been processed.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-lane-tunnel-convoy-booking-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping only one best plan per time. The second best plan may end in the direction that the next booking needs.

**When the wait depends on the type, keep one sorted prefix maximum for each type.**
