## Problem

**Make all boards equal with jobs that add 1 cm to one board and 2 cm to another, using the fewest jobs.**

```text
Input   Output
1       3 2
3       1 3 1
2 7 3   3 1 2
```

The final length is 7, the shortages are 5, 0 and 4, and their total 9 needs exactly three jobs.

## Understand The Problem

- A job adds exactly 3 cm in total, so the final length `T` gives the job count.
- The two boards of a job are different.
- Line `i j k` stands for `k` equal jobs.

> **Note:** `M` can be far larger than 32 bits, so the plan must be grouped.

## Coming Up With The Solution

### Example 1: two boards

Boards of 1 and 3 cm. At T = 3 the shortage is 2, not divisible by 3. At T = 5 the shortages are 4 and 2: two jobs. Board 1 gets two big blocks and board 2 two small ones.

**Why this example?** It shows that the longest length is often not enough.

### Brute force

Try every final length and every order of jobs. That grows very fast.

### Optimal

With `d = T − a` and `m = Σd/3`, board i takes `y` big and `d − 2y` small blocks. It is in `d − y ≤ m` jobs, so `y` lies between `max(0, d − m)` and `d/2`, and the y must sum to m. This is possible when `ceil(d/2) ≤ m`, the number of odd d is at most m, and `Σmax(0, d − m) ≤ m`. Binary search the two smooth conditions and step a few times. Pair the small line with the big line taken from the last board. Only one board can overlap itself, and it is in at most m jobs, so enough jobs without it exist to trade partners.

## Writing The Solution

Read the input, call `equalBoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-size-glue-blocks-equal-boa-run]]

The time complexity is O(n log A) and the extra space is O(n).

Common mistake: taking the first length that divides by 3, or leaving a board paired with itself.

**First find the counts that are possible, then worry about who pairs with whom.**
