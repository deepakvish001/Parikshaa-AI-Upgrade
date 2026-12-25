## Problem

**Answer each request in order, never letting three accepted bookings run at once.**

```text
Input    Output
6        YES
30 60    YES
80 100   YES
45 90    NO
50 55    YES
60 80    YES
20 40
```

The first two are apart. The third overlaps both, so 45-60 and 80-90 become full. The fourth is inside 45-60 and is refused. The fifth and sixth avoid the full stretches.

## Understand The Problem

- A booking holds a projector from `start` up to, but not including, `end`.
- The order of requests matters, and it cannot be changed.
- A refused request blocks nothing later.

> **Note:** Two at once is allowed. Only a third one at the same moment is the problem.

## Coming Up With The Solution

### Example 1: a request that meets two bookings at different times

Accept 2 to 6, then 9 to 12. Request 5 to 10 overlaps both, but never both at one moment, so it is accepted and the full stretches are 5-6 and 9-10. A request 6 to 9 touches them only, so it is accepted too. A request 8 to 10 now covers minute 9, so it is refused.

**Why this example?** Counting the overlapping bookings would refuse the third request wrongly, so it shows what must really be checked.

### Brute force

For each request, try every pair of accepted bookings and see if the three share a minute. With 3000 requests this is billions of checks.

### Optimal

A third booking fails only where two already run. So keep those stretches in a second list. If the request overlaps any of them, refuse it and change nothing. Otherwise its common part with each accepted booking is a new full stretch. Add these, then add the booking. Both lists are walked once per request.

## Writing The Solution

Read the input, call `acceptBookings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-projectors-booking-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: adding the shared stretches while still checking, so a refused request leaves marks behind.

**Remember where it is already full, and check first, then write.**
