## Problem

**How do you build a chain of stages where each value is pushed in at one end and travels on by itself?**

```text
Input    Output
2 1 8    -
cut 2    -
pack 2   10
min 10   -
1 5      10
2 7      -
2 10     12 end:12:2
1 2      end:10:1
1 9
1 4
1 end
2 end
```

At counter 1 the amounts 5 and 9 become 3 and 7, which pack into 10. The 4 becomes 2 and waits, until closing sends it on.

## Understand The Problem

- `pack` sends a sum only when the group is full or the counter closes.
- Later stages see that sum, not the single amounts.

> **Note:** the two counters have separate coroutines, so they share nothing.

## Coming Up With The Solution

### Example 1: closing with two packs

Take `pack 2` then `pack 3` and send 1, 2, 3. The first pack sends 3 and keeps 3. The second keeps the 3 it got. On `end` the first sends its 3, then `None`. The second now has 3 and 3, sends 6, then passes `None` to the box, which shows `6 end:6:1`.

**Why this example?** it shows why a stage must send its rest before it passes `None` down.

### Brute force

Keep a list of the amounts moving through, apply each stage to the list, and add up the whole box list every time. It is correct, but adding the box again for each donation is quadratic.

### Optimal

A generator does nothing until the first `next`, so a decorator calls `next` and returns the ready coroutine. Each stage is `while True` with `x = yield`, keeps a few numbers, and calls `nxt.send` when its rule says so. The box keeps a running total and count.

## Writing The Solution

Read the input, call `pack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * stages) and the extra space is O(stages).

Common mistake: forgetting the first `next`; the very first `send` of a number then raises `TypeError`.

**In a push pipeline every stage is primed, holds its own state and decides what moves on.**
