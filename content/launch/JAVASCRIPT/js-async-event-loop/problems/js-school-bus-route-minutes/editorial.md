## Problem

**How do you make each bus wait for a timer at a light and only for one round on a clear road?**

```text
Input    Output
2 2      flag down
red TS   blue stop 1
blue S   blue done
         minute 1
         red stop 1
         red stop 2
         red done
         minute 2
```

Blue pauses once with `await null` and finishes before any timer fires. Red's light waits behind the first clock timer. After its timer, the clear second stop needs only one more round, so both lines come together.

## Understand The Problem

- A `T` lets the whole microtask queue and the older timers go first.
- An `S` lets only the waiting microtasks go first.

> **Note:** the clock writes one minute per timer, so it shows which buses really waited.

## Coming Up With The Solution

### Example 1: one light in the middle

A bus `red` with route `STS` and a clock of 2. It writes stop 1 after one round. At the light it sets a timer, which stands behind the clock's first timer. So `minute 1` comes, then stop 2 and, one round later, stop 3 and the done line. Then `minute 2`.

**Why this example?** the two kinds of waiting give different places for the clock's lines.

### Brute force

One could set a timer for each light without awaiting it and write the line inside. Then the loop runs on, the clear stops are written first, and the stops of one bus come out of order.

### Optimal

A timer takes a callback, not a promise. Make the promise yourself with `new Promise((resolve) => setTimeout(resolve, 0))` and await it. All 0 ms timers run first in, first out, and between two of them every microtask runs. For a clear road `await null` is enough. The loop keeps each bus in order.

## Writing The Solution

Read the input, call `ride`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total stops) and the extra space is O(b).

Common mistake: writing `await setTimeout(...)`; it awaits a timer object, which takes only one round.

**To await a callback, wrap it in a promise.**
