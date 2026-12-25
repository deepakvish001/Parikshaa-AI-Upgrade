## Problem

**Accept or refuse bookings so that a cleaning break always stays between them.**

```text
Input     Output
6 2       1
B 10 20   1
B 30 40   0
B 21 27   1
B 22 28   1
C 10      1
B 5 20
```

21 is only 1 unit after the end 20, so it is refused. 22 to 28 leaves 2 units before and after, which is just enough.

## Understand The Problem

- `end` itself is free.
- The break is needed both before and after a new booking.
- `cancel` looks only at the start time.

> **Note:** Saved bookings never overlap, so sorting them by start also sorts them by end.

## Coming Up With The Solution

### Example 1: a gap of 1 and a slot in the middle

With gap 1, save 3 to 6 and 12 to 15. Try 7 to 11: 6 + 1 is not above 7 and 11 + 1 is not above 12, so it is saved. Try 16 to 18: 15 + 1 is not above 16, saved. Try 6 to 7: refused, 6 + 1 is above 6.

**Why this example?** It shows a fit that uses the break exactly and a touch that is refused.

### Brute force

Compare every new booking with all saved ones. With 40000 accepted bookings that is about 800 million comparisons.

### Optimal

Keep an ordered map from start to end. Take the first booking with start at or after the new start, and the one before it. If neither is too close, insert. Cancel is a plain erase by key.

## Writing The Solution

Make one `TurfDiary`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:turf-bookings-with-cleaning-ga-run]]

The time complexity is O(log q) with a tree map and the extra space is O(q).

Common mistake: checking only one neighbour, or using `>=` so that an exact break is refused.

**In a sorted set of separate intervals, a newcomer has only two neighbours to fear.**
