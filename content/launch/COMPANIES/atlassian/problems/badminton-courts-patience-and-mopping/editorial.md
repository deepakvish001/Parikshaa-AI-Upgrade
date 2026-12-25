## Problem

**Say which court each group gets, or 0 if it goes home.**

```text
Input      Output
5 2 5      1 2 0 1 2
0 30 0
10 20 0
20 10 5
28 10 10
40 15 0
```

The two courts fill up first, and both are ready again at minute 35. The third group can wait only 5 minutes, the fourth can wait 10, so only the fourth gets a booking.

## Understand The Problem

- The groups are served in the given order, which is also the order of arrival.
- A court is ready `c` minutes after a game ends.
- A group that goes home changes nothing.

> **Note:** "Smallest number" is the rule for courts that are ready now. "Earliest ready" is the rule for courts that are not.

## Coming Up With The Solution

### Example 1: one court and a patient group

Take one court, mopping of 2 minutes. A group at minute 0 plays 4 minutes, so the court is ready at minute 6. A group at minute 3 that can wait 3 minutes is booked, and the court is next ready at 6 + its game + 2.

**Why this example?** The wait is exactly the patience, which is allowed. It shows that the test is `<=`.

### Brute force

Keep the ready minute of every court and scan all of them for each group. With 25000 groups and 25000 courts that is over 600 million steps.

### Optimal

Keep the ready courts in a min-heap by number and the busy ones in a min-heap by ready minute, then number. Arrivals never go back in time, so a court moves to the ready heap only when its minute has passed. If no court is ready, the top of the busy heap is the only one worth asking about. Use 64-bit numbers for the minutes.

## Writing The Solution

Read the input, call `assignCourts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badminton-courts-patience-and-run]]

The time complexity is O((n + k) log k) and the extra space is O(n + k).

Common mistake: using one heap by ready minute, which hands out the court that has waited longest and not the smallest number.

**Two questions with two different orders need two heaps.**
