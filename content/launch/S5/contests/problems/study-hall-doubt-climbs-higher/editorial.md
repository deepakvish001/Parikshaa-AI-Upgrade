## Problem

**For every seat, find where the chain of questions ends.**

```text
Input             Output
8                 4 4 4 4 4 4 8 8
6 2 3 8 4 1 3 8
```

Seats 4 and 8 have the top marks. Seats 1 to 6 reach seat 4, and seat 7 sits right next to seat 8.

## Understand The Problem

- A question always goes to strictly higher marks, so a chain can never loop.
- Every chain ends at a student with the highest marks, but not always the nearest one.
- The tie rule matters only when both sides are equally near.

> **Note:** Passing a doubt is following pointers. Find the pointers first, then follow each one only once.

## Coming Up With The Solution

### Example 1: a rising row

Take marks 2, 3, 5, 9. Seat 1 asks seat 2, seat 2 asks seat 3, seat 3 asks seat 4. Filling from the top: seat 4 gets 4, seat 3 copies 4, then seat 2 and seat 1 copy it too.

**Why this example?** One long chain is the case where walking again from every seat costs the most.

### Brute force

Look outwards seat by seat for a higher student, move there and repeat. With 100000 students this needs billions of steps.

### Optimal

A stack with falling marks gives the nearest strictly higher seat on the left in one pass, and a second pass from the other end gives the right one. Pick between them by distance, then marks, then left. Sort seats by marks from high to low. A seat with no higher student is its own solver. Any other seat copies the solver of the seat it asks, which has higher marks and so is already filled.

## Writing The Solution

Read the input, call `doubtSolvers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:study-hall-doubt-climbs-higher-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sending every doubt straight to the nearest topper. The chain moves step by step and may end at a different one.

**When every pointer goes to a larger value, fill the answers from large to small.**
