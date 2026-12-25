## Problem

**How can each button keep its own train but still see the latest delay?**

```text
Input      Output
1 1 5      buttons 1
Mail 600   Mail 605
call 1
```

There is one train at `600` and the board shows `5`, so the button says `605`.

## Understand The Problem

- The number printed after a name uses the delay of that moment.
- The `trains` list is useless after your function returns.

> **Note:** one value must be fixed early and another read late.

## Coming Up With The Solution

### Example 1: the trap in three lines

Write `fs = [lambda: t for t in [1, 2, 3]]`. Calling `fs[0]()` gives `3`, not `1`. All three functions share the one variable `t`, and by the time they run it holds `3`. With a helper `keep(t)` returning `lambda: t`, each call has its own `t`, and `fs[0]()` gives `1`.

**Why this example?** the helper call creates a new local name for every item.

### Brute force

Store a copy of the timetable and look up the number on each press. It works, but here the driver expects a list of functions.

### Optimal

Call a helper `button(name, minute)` once per train and return the inner function from it. Its `name` and `minute` belong to that call alone. Do not copy the delay: the inner function reads `board["delay"]` every time it runs, so it sees changes.

## Writing The Solution

Read the input, call `make_announcers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing the lambda straight inside the loop, or reading the delay outside the inner function.

**A closure remembers names, not the values they had.**
