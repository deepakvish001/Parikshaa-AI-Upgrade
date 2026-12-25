## Problem

**Find when all services have finished, or count those that can never start.**

```text
Input         Output
4 3           80 0
30 50 20 10
1 3
2 3
3 4
```

Service 3 must wait for both 1 and 2, so it begins at 50, the later of 30 and 50. It runs 20 ms, and service 4 adds 10 ms more.

## Understand The Problem

- Independent services run side by side; their times are not added.
- A service waits for the latest of its earlier services.
- Stuck services include those that only depend on a circle.

> **Note:** Finish times can reach 3·10^13.

## Coming Up With The Solution

### Example 1: two paths of different length

Take times 4, 1, 1, 1 with rules `1 4`, `2 3`, `3 4`. The path through 1 reaches service 4 at time 4, the path through 2 and 3 at time 2. Service 4 begins at 4 and finishes at 5.

**Why this example?** The longer path in time has fewer services.

### Brute force

Sweep over all services and finish those whose earlier ones are done, until nothing changes. A chain numbered backwards needs one sweep for each service, about a billion steps.

### Optimal

Count how many rules each service is still waiting on. Put the services with zero in a queue. When one leaves the queue, its finish time is final; offer it as a begin time to each follower, keeping the largest, and lower their counts. A follower that reaches zero joins the queue. Services that never join are in a circle or behind one.

## Writing The Solution

Read the input, call `bootTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-startup-services-boot-ti-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking the begin time from the last processed rule instead of the maximum.

**Process in dependency order, and whatever never becomes free is stuck.**
