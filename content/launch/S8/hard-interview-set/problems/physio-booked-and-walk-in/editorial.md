## Problem

**Treat all booked patients and as many walk-ins as possible, each before the deadline.**

```text
Input    Output
5        2
3 4 0
2 6 0
3 7 1
2 9 0
4 10 0
```

The walk-in of 3 minutes is replaced when the booked patient arrives, and the walk-in of 4 minutes is sent home at the end. The two short walk-ins remain, so the answer is 2.

## Understand The Problem

- `d` is the minute by which the treatment must be over, not the start.
- The order of treatment is yours to choose.
- `-1` is only about booked patients.

> **Note:** For a fixed set of patients, treating them in deadline order is always safe.

## Coming Up With The Solution

### Example 1: one booked patient and three walk-ins

Walk-ins (4, 4), (2, 5), (2, 8) and a booked (3, 9). Take the first: time 4. Add (2, 5): time 6 passes 5, so drop the 4, time 2. Add (2, 8): time 4. Add the booked: time 7, which fits 9. Two walk-ins.

**Why this example?** It shows that dropping the longest frees the most time while losing only one patient.

### Brute force

Try every set of walk-ins and check it. With 40000 walk-ins the number of sets is far beyond any computer.

### Optimal

Sort by deadline. Keep a running total and a max-heap of chosen walk-ins. Add each patient. While the total is past the current deadline, remove the longest walk-in from the heap. Removing the longest keeps the same count as any other choice and leaves the least time used, which only helps later. A booked patient is never removed. If the heap is empty and the total is still too large, the booked patients alone cannot make it.

## Writing The Solution

Read the input, call `mostWalkIns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:physio-booked-and-walk-in-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: removing only the newest patient, or removing only one when a long booked patient needs several walk-ins to go. Use 64-bit totals.

**When a deadline breaks, give up the job that costs the most time among those you are allowed to give up.**
