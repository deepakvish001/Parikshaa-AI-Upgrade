## Problem

**How do you share `k` points among threads that each need several at once, in arrival order?**

```text
Input    Output
3 5      testing: 4
in 4 2   testing: 4
in 7 2   testing: 7
out 4    testing: 7 9
in 9 1   testing: 9
out 7
```

With `3` points, loco 4 holds `2`. Loco 7 needs `2` and waits. When 4 leaves, 7 gets in, and loco 9 takes the one point that is left.

## Understand The Problem

- `need` points are taken together or not at all.
- A later loco may not pass an earlier one.
- A failing test must not lose points.

> **Note:** a lock would let only one loco test at a time.

## Coming Up With The Solution

### Example 1: a big loco at the head of the line

Take `k = 3`. Loco 1 holds `2`. Loco 2 needs `3` and waits. Loco 3 needs only `1`, and one point is free, but 2 asked first, so 3 waits too. When 1 leaves, loco 2 takes all `3`.

**Why this example?** it shows that fairness changes who gets in.

### Brute force

Keep a queue and a free count under `synchronized` and `wait` until your loco is at the front and enough points are free. It works, but you must write the queue and the wake-ups yourself.

### Optimal

A `Semaphore(k, true)` already does this. `acquire(need)` waits until `need` permits are free and takes them in one step, so a waiting thread holds nothing. The fair setting serves callers in arrival order. Put `test.run()` inside `try` and `release(need)` inside `finally`: then the points come back after a normal end and after an exception, and the exception still travels up.

## Writing The Solution

Make one `PowerYard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: calling `acquire()` in a loop, which lets two locos each hold half and wait forever; or forgetting `true`, so a small newcomer overtakes.

**Take all permits in one call, give them back in `finally`.**
