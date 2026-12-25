## Problem

**Cancel one booking so that the longest empty stretch of the day is as long as possible.**

```text
Input   Output
3 100   50 2
35 50
60 90
10 30
```

In start order the bookings are 3, 1, 2. Cancelling booking 2, the last one, frees everything after minute 50.

## Understand The Problem

- Exactly one booking goes, even when nothing is gained.
- Overlapping bookings can hide each other, so removing one may free nothing.
- The day has two walls, minute 0 and minute `T`.

> **Note:** In start order, the free time before a start depends only on the latest end among the earlier bookings.

## Coming Up With The Solution

### Example 1: one long booking over two short ones

Day 0 to 100 with bookings 0 to 100, 10 to 20 and 30 to 40. Cancel the long one and the free parts are 10, 10 and 60. The answer is 60 with booking 1.

**Why this example?** The long booking is not next to the gap it was hiding. Only the second latest end shows it.

### Brute force

Cancel each booking, merge the rest and measure. After one sort this is still 1.6 billion steps for 40000 bookings.

### Optimal

Sort by start. Walk through, keeping the largest end, whose it is, and the second largest end. At the next start, the gap is that start minus the largest end, and if the owner is cancelled it is the start minus the second. If the booking at this place is cancelled, the gap runs from the largest end before it to the following start. Treat `T` as one last start.

## Writing The Solution

Read the input, call `bestCancel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-hall-drop-one-booking-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: looking only at the neighbours of the cancelled booking. A long booking covers gaps far to its right.

**When one element may be removed from a running maximum, keep the top two.**
