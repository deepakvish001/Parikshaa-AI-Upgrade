## Problem

**Find the smallest line of roll numbers that can be reached by swapping neighbours of different hostels.**

```text
Input     Output
4         7 4 9 2
1 2 1 2
9 7 2 4
```

Hostel 1 holds 9 then 2 and hostel 2 holds 7 then 4. The first place goes to 9 or 7, and 7 is smaller. The second place goes to 9 or 4, and 4 is smaller. Then 9 and 2 follow.

## Understand The Problem

- A swap never changes the order of two students of the same hostel.
- Every order that keeps each hostel's own order can be reached.
- All roll numbers differ, so there is one best line.

> **Note:** Sorting everything is not allowed: a small roll number can be locked behind a large one of the same hostel.

## Coming Up With The Solution

### Example 1: a small number locked behind a large one

Take hostel 1 with rolls 8 then 1 and hostel 2 with roll 5. The front can be 8 or 5, so 5 goes first. Then 8, then 1. The answer is 5 8 1, although 1 is the smallest roll.

**Why this example?** Swapping only out-of-order neighbours starts from 8, 1, 5 and finds no swap to make, so it stays at 8 1 5.

### Brute force

Try every allowed swap from every line and keep the smallest line reached. The number of lines grows like a factorial, so this works only for about 8 students.

### Optimal

The hostels are queues that keep their own order, and you merge them. Put the front student of every hostel in a min-heap by roll number. Take the smallest, write it down, and push the next student of the same hostel. Each student enters and leaves the heap once, so the work is `O(n log n)`.

## Writing The Solution

Read the input, call `bestLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-line-hostel-friends-swap-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: bubbling a smaller number forward only when it is next to a larger one, which gets stuck early.

**When groups keep their own order and can mix freely, merge queues by their fronts.**
