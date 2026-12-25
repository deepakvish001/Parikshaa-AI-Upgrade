## Problem

**When does the speaker really talk, and whom does it greet, if it may talk only once per window?**

```text
Input            Output
10 4             0 asha 1
0 call asha 1    10 meena 3
3 call ravi 2    25 john 4
7 call meena 3
25 call john 4
```

In sample 1 `asha` opens the window. `ravi` and then `meena` arrive inside it, so only `meena` is kept and runs at 10. `john` at 25 finds no window and runs at once.

## Understand The Problem

- The window starts at a run of `fn`, not at a call.
- A waiting call keeps its own `this` and arguments.

> **Note:** every run, early or late, must be followed by a full window.

## Coming Up With The Solution

### Example 1: a busy minute

With `wait` 5, calls come at 0, 1 and 6. The call at 0 runs and opens a window to 5. The call at 1 waits and runs at 5, opening a window to 10. The call at 6 falls inside that window, so it runs at 10, not at 6.

**Why this example?** the run at 5 was a late one and still closed the gate for 5 ms.

### Brute force

Store the time of the last run and allow a call only if `wait` has passed. It needs no timer, but a call that arrived too soon is lost forever instead of running later.

### Optimal

Keep the timer id of the open window and one slot for the waiting call. A call without a window opens one and runs; a call inside stores itself in the slot. When the timer fires, run the slot if it is full and open the next window. `flush` clears the timer and does the same at once; `cancel` clears the timer and empties the slot.

## Writing The Solution

Read the input, call `throttle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: leaving the old timer alive in `flush`, which then cuts the new window short.

**One timer for the window, one slot for the latest call.**
