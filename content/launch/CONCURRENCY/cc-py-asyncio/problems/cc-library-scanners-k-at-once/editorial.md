## Problem

**How do you scan all books with at most `k` inside at any moment, without leaving a scanner idle?**

```text
Input    Output
3 2      peak 2
4 0 11   start 0 0 1
1 0 22   codes 11 22 33
2 0 33
```

Books 0 and 1 take the two scanners at time 0. Book 1 needs one unit, so book 2 enters at time 1 while book 0 is still inside.

## Understand The Problem

- `scan(i)` is a coroutine; it only runs when you await it.
- A jam is an exception, and its scanner is free after it.
- The entry times show whether a free scanner was ever left waiting.

> **Note:** the clock belongs to the program around you, so your code never needs `sleep`.

## Coming Up With The Solution

### Example 1: one long book, two short ones

Take two scanners and scan times 5, 1, 1. Books 0 and 1 enter at time 0. Book 1 leaves at time 1 and book 2 enters then. It leaves at time 2, and book 0 leaves at time 5. A solution that waits for a whole group would start book 2 only at time 5.

**Why this example?** the long book shows the difference between a limit and a group.

### Brute force

Keep for each of the `k` scanners the time when it becomes free, and give each book to the earliest one. This computes the times on paper, but your function cannot use it, because it does not know how long a scan takes. It costs `O(n * k)`.

### Optimal

Start one coroutine per book with `asyncio.gather`, which also keeps the results in the order of the books. All of them share one `asyncio.Semaphore(k)`. A semaphore holds a counter: entering lowers it, leaving raises it, and a coroutine that finds it at zero sleeps. Sleepers are woken in the order they asked, so books enter in number order. `async with` returns the place when the block ends in any way.

## Writing The Solution

Read the input, call `scan_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `acquire` and then `release` by hand, and skipping `release` when `Jam` is raised. After `k` jams nobody can enter and the program is stuck.

**A semaphore limits how many run; `async with` makes sure every place comes back.**
