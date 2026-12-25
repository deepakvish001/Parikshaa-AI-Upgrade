## Problem

**Seat n students on the fewest benches of size k with no branch twice on a bench.**

```text
Input       Output
5 4         3
2 7 2 7 2   1 1 2 2 3
```

Branch 2 has 3 students, so at least 3 benches are needed. Also 5 students with 4 seats need 2. The larger number is 3, and a seating with 3 benches exists.

## Understand The Problem

- `branch[i]` is only a label; only which students share it matters.
- You print one bench number for every student, in input order.
- Any seating with the fewest benches is accepted.

> **Note:** First find a number you cannot go below, then build a seating that reaches it.

## Coming Up With The Solution

### Example 1: seats and branches both matter

Take k = 2 and branches 5, 5, 6, 7, 8. There are 5 students, so seats ask for 3 benches, and branch 5 asks for 2. So b = 3. Sorted by branch they go to benches 1, 2, 3, 1, 2. The two students of branch 5 are on benches 1 and 2.

**Why this example?** Here the seats, not the biggest branch, decide the number of benches.

### Brute force

Try 1 bench, 2 benches, and so on, placing students in every possible way. It takes exponential time, so it only works for about 10 students.

### Optimal

Two limits cannot be beaten: each student of the biggest branch needs a different bench, and n students need at least n / k benches, rounded up. Let b be the larger of the two. Sort the students by branch, so each branch is one block, and deal them to benches 1 to b in turns. A block has at most b students, so they go to b different benches or fewer. Each bench gets at most n / b rounded up, which is at most k. So b benches are enough.

## Writing The Solution

Read the input, call `seatBenches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-benches-no-same-branch-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using only one of the two limits, or filling one bench completely before starting the next.

**Find the lower bound first; then deal in turns to reach it.**
