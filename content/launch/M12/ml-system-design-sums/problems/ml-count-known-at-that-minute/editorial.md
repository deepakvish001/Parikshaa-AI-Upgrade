## Problem

**For every ride find the newest measurement of its driver that had already arrived, if it is still fresh enough.**

```text
Input          Output
1              0.00 3.00 6.00 6.00 0.00
3 5 30 0.00    -1 5 15 30 -1
7 10 5 3.00
7 20 25 8.00
7 30 2 6.00
7 14
7 15
7 45
7 60
7 61
```

At 45 the measurement of minute 20 arrives late, but the one from minute 30 is already there, so 6.00 stays. At 61 it is 31 minutes old and the fallback is used.

## Understand The Problem

- `measured + delay` decides whether a record may be used, `measured` decides which one is best.
- The age is counted from the measurement, not from the arrival.
- The age `-1` marks the fallback, also when the fallback equals a real value.

> **Note:** A model trained on numbers it could not have had looks excellent in tests and fails on the road. This mistake is hard to see later, so the join must be right.

## Coming Up With The Solution

### Example 1: a driver's rating

Records (measured, usable, value): (5, 6, 1), (9, 20, 2), (12, 13, 3). In usable order: minute 6 value 1, minute 13 value 3, minute 20 value 2. The best so far is 1, 3, 3. A ride at 14 uses 3 and a ride at 25 still uses 3.

**Why this example?** The last arrival is not the newest measurement, which is where simple joins go wrong.

### Brute force

For each ride look at all records. That is 225 million comparisons at the limits.

### Optimal

Rank the records by measured, usable and input place. Sort them by driver and usable minute and carry the largest rank so far inside each driver. A binary search for the ride's driver and minute gives the last usable record, and there the best one is ready. If the newest is too old, all others are older, so one check is enough.

## Writing The Solution

Read the input, call `known_then`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n)) and the extra space is O(n + m).

Common mistake: Taking the record that arrived last.

**Arrival opens the door, measuring decides the winner.**
