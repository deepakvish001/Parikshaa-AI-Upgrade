## Problem

**For each lucky number find the first locker from it that nobody holds.**

```text
Input    Output
5        7 7 11
6 2 3
4 0 4
9 0 5
5 0 0
10 0 0
3
4 7 9
```

Lockers 4, 5, 6, 9 and 10 are taken. From 4 the answer is 7, 7 is free itself, and from 9 it is 11.

## Understand The Problem

- A free x is its own answer.
- There is no last locker.
- The list never changes between workers.

> **Note:** All numbers of one unbroken run share the same answer, so compute it once.

## Coming Up With The Solution

### Example 1: two runs

Taken: 2, 3, 8. From the back: after 8 is 9. After 3 is 4, since 8 does not follow 3. 2 is followed by 3, so it takes 4 too. Asking 2 gives 4, asking 5 gives 5.

**Why this example?** It shows one run that shares its answer and one number outside every run.

### Brute force

Climb from x one locker at a time. With 30000 workers and a run of 30000 lockers that is hundreds of millions of steps.

### Optimal

Read the tree inorder to get the sorted list. Fill from the back the first free number after each entry. For a worker, binary search x: if it is not taken answer x, else answer the stored value.

## Writing The Solution

Read the input, call `freeLockers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:locker-room-first-free-number-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: answering x + 1 without looking further along the run.

**Prepare each run once and every question is one search.**
