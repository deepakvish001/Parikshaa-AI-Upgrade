## Problem

**Accept requests for the largest total fee without overfilling any day.**

```text
Input       Output
5 4         115
1 2 2 1 1
1 3 60
2 2 10
3 5 45
4 5 20
```

Requests 1, 2 and 3 pay 60 + 10 + 45 = 115. Request 4 would put two bookings on day 4, which has one floor.

## Understand The Problem

- `c[t]` can rise and fall, and may be 0.
- A request needs all of its days.
- With floors all alike and moves allowed, only the daily count matters.

> **Note:** If the count on every day is within the free floors, floors can always be handed out.

## Coming Up With The Solution

### Example 1: one long request against two short ones

One floor, four days. One request takes all four days for 10. Two others take days 1-2 and days 3-4 for 6 each. Taking the biggest first gives 10 and blocks both. The two short ones give 12.

**Why this example?** A dear request can block several requests that are worth more together.

### Brute force

Accept or refuse each request and keep the floors left per day. With 200 requests the choices explode.

### Optimal

Think of each free floor as a token walking along the days. An idle floor moves from day t to t + 1 for free. A booking moves it from l to r + 1 and earns the fee, so that edge costs minus the fee and has capacity 1. When c rises at a day, send that many tokens in from the source; when it falls, let that many leave to the sink. Then on day t the idle tokens plus the active bookings equal c[t]. The cheapest way to move all tokens gives the largest fee.

## Writing The Solution

Read the input, call `bestBookings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:studio-bookings-with-changing-run]]

The time complexity is O(F · (d + k) · d), F the tokens that enter and the extra space is O(d + k).

Common mistake: giving every day the largest number of floors, or accepting greedily by fee.

**Capacities that change along a line become supplies and demands at the points where they change.**
