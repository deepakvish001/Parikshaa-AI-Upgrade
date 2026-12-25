## Problem

**Simulate the counter and report the minute at which each student is served.**

```text
Input   Output
6       0 4 5 1 2 3
0 1
0 1
0 1
0 2
1 3
2 4
```

Hostel 1 gets the first plate, then hostels with no plate yet go first, so students 4, 5 and 6 eat before the rest of hostel 1.

## Understand The Problem

- One plate a minute, and arrivals of minute `t` can eat at minute `t`.
- The plate count belongs to the hostel and is never reset.
- Arrival times can be as large as `10^9`.

> **Note:** A hostel's key changes only when that hostel is served.

## Coming Up With The Solution

### Example 1: a late newcomer

Students 1 and 2 of hostel 1 come at minute 0, and student 3 of hostel 2 at minute 1. Student 1 eats at minute 0. At minute 1 hostel 2 has 0 plates against 1, so student 3 eats. Student 2 eats at minute 2.

**Why this example?** The newcomer passes a student who waited longer, because the rule looks at hostels.

### Brute force

Before each plate, look at every hostel with a waiting student. With 50000 hostels this is more than a billion steps.

### Optimal

Keep a queue per hostel and a priority queue holding the pair (plates, first student) of each non-empty hostel. Add the arrivals of the current minute, pop the smallest pair, serve that student, raise the count, and push the hostel back if its queue is not empty. New students join the back of a queue, so no entry in the priority queue ever goes out of date. If nobody waits, jump to the next arrival.

## Writing The Solution

Read the input, call `serveMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-counter-fair-hostel-turns-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: walking through time one minute at a time, or forgetting a hostel's count when its queue empties.

**Put groups, not people, into the priority queue.**
