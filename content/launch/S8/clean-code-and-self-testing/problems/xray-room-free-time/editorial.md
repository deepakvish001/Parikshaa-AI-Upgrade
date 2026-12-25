## Problem

**Find the total free time and the longest free stretch of the room.**

```text
Input      Output
4 10 100   40 20
30 60
0 20
70 80
40 50
```

In order of start, the busy point goes 20, 60, 60, 80. The gaps are 10 and 10, and the tail from 80 to 100 is 20. So the answer is 40 and 20.

## Understand The Problem

- Bookings are unsorted and may overlap.
- Time outside the open hours does not count.
- A booking that ends exactly where the next begins leaves no gap.

> **Note:** The open hours act as walls. Clipping each booking to them removes many special cases.

## Coming Up With The Solution

### Example 1: a short booking inside a long one

Hours 0 to 20, bookings 1 to 15, 2 to 3 and 17 to 18. The busy point is 15 after the first, and stays 15 after the second. The gaps are 1, 2 and then the tail of 2. Total 5, longest 2.

**Why this example?** The inner booking must not pull the busy point back.

### Brute force

Cut the hours at every booking edge and test all bookings for each piece. With 40000 bookings this is billions of checks.

### Optimal

Clip each booking to the open hours and drop the empty ones. In order of start, if a booking begins after `busy_until`, that difference is a free stretch. Then move `busy_until` to the larger of itself and the end. After the loop, the stretch up to `end` is also free.

## Writing The Solution

Read the input, call `freeTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:xray-room-free-time-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `busy_until = r`, which breaks on nested bookings.

**Sort by start, take the larger end, and check the tail.**
