## Problem

**How do we move and swap two pointers that belong to `main` from inside functions?**

```text
Input   Output
3 4     1 3
5 0 2   2 3
G A     3 2
N A     3 2
S S     6 0 3
G A
```

A gives a dose at bed 1 and moves to bed 2. The trade sends A to bed 3 and B to bed 2, and the last dose lands on bed 3.

## Understand The Problem

- A nurse is a pointer into the array of dose counts.
- A trade changes the pointers only; the array stays as it was.

> **Note:** `int **at` holds the address of an `int *`, so `*at` is the pointer and `**at` is the count.

## Coming Up With The Solution

### Example 1: a trade seen through values

Put A on a bed with 8 doses and B on a bed with 3. In `trade_places`, save `*a`, copy `*b` into `*a`, then put the saved pointer into `*b`. Now A looks at the bed with 3 and B at the bed with 8. Neither number moved.

**Why this example?** swapping the counts would print the same beds for A and B as before and spoil the list of doses.

### Brute force

Forget the pointers and keep two bed numbers. It gives the right output, but the task is to change the pointers that `main` holds, and only their addresses let a function do that.

### Optimal

`main` calls `next_bed(&a, beds, n)` and `trade_places(&a, &b)`. In `next_bed`, if `*at` equals `beds + n - 1`, set `*at = beds`, otherwise add one to `*at`. In `trade_places`, swap `*a` and `*b` using a temporary of type `int *`. Each command then takes constant time.

## Writing The Solution

Read the input, call `next_bed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(1).

Common mistake: writing `**a` and `**b` in the swap, which exchanges the dose counts and leaves both nurses where they were.

**One more star means one level up: pass a pointer's address to change the pointer.**
