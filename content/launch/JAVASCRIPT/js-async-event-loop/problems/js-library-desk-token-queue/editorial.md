## Problem

**How do you run tasks one by one and still control where each start falls in the event loop?**

```text
Input     Output
2 4       b
0 t       start T2
1 -       end T2
add 1     a
micro a   done T2
add 2     start T1
log b     end T1
          done T1
          timer T1
```

`add 1` finds the desk idle and queues the start. The script queues `a`, adds `T2` and prints `b` first. The start then picks the urgent `T2`. `T1` waits for a timer, so its own timer step prints last.

## Understand The Problem

- Synchronous lines run first, then all microtasks, then one timer and again all microtasks.
- Choosing late lets a newer urgent task overtake.

> **Note:** between two tasks the desk is resting, not idle.

## Coming Up With The Solution

### Example 1: an add during the rest

`A` ends while `B` waits, so a timer for the next start is set. An earlier timer adds an urgent `C`. The desk is still busy, so `add` only stores `C`. When the start timer fires, it looks at the urgent line and takes `C`, then rests again before `B`.

**Why this example?** the choice is made when the task starts, not when the timer was set.

### Brute force

Draw the microtask queue and the timer queue and move one callback at a time. It gives the right log for one script, and is how to check your code.

### Optimal

Keep two arrays and a flag `busy`. `add` returns a new promise, stores the task with its `resolve` and `reject`, and if `busy` is false sets it and queues `start` as a microtask. `start` is `async`: it takes the next task, awaits it inside `try`, then sets a zero timer for itself if anyone waits, or clears `busy`. Last, it settles the promise of `add`. A failure only rejects that one promise.

## Writing The Solution

Read the input, call `makeDesk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + s) and the extra space is O(m).

Common mistake: clearing `busy` before the rest timer. An `add` in that gap starts a second worker, and two tasks run together.

**A queue is a flag, two lines and one clear rule for when to start.**
