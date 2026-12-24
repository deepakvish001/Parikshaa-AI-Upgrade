## Problem

**Find the earliest minute the parcel reaches the customer, and the meeting point.**

```text
Input   Output
4 3     10 2
1 4 3
1 2 4
2 4 1
2 3 6
```

At point 2 the riders are both there at minute 4, and the ride to point 3 takes 6, giving 10. Point 3 ties, and point 1 gives 5 + 10 = 15.

## Understand The Problem

- The riders move at the same time, so the meeting happens at the later arrival.
- Meena stops after the handover and Farhan rides on.
- The answer is `-1` if no point is reachable for both and connected to c.

> **Note:** Streets are two-way, so the time from x to c equals the time from c to x.

## Coming Up With The Solution

### Example 1: a meeting place that is not the earliest

Take riders 1 and 2 in a triangle with point 3. The street 1-2 takes 8, 1-3 takes 5, 2-3 takes 5 and point c is 3. Meeting at 3 gives 5 + 0 = 5. Meeting at 1 gives 8 + 5 = 13.

**Why this example?** It shows that the waiting rider costs the larger time, not the sum.

### Brute force

Find the three sets of times by improving over all streets until nothing changes, then try all points.

### Optimal

For a meeting point x the parcel reaches c at the later of the two arrivals plus the ride from x to c. All three parts are shortest times, so run Dijkstra three times. Then check every point once and keep the first smallest value.

## Writing The Solution

Read the input, call `handover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-riders-handover-point-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: adding the two riders' times, or choosing the soonest meeting and ignoring the ride that follows.

**When two things happen at the same time, use the larger, and when one follows another, add.**
