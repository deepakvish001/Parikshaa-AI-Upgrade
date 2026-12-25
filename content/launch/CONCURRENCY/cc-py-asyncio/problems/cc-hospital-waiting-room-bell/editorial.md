## Problem

**How can a patient sleep until a call or a bell, whichever comes first, and tidy up afterwards?**

```text
Input       Output
3 2 3       2:seen
1 1 2       1:home 3:seen
1 1 2       -
2 2 1 1 3   forgotten 0
1 1 1       waiting 0
```

Patient 2 leaves at the first moment. In the second, the ward bell sends patient 1 home while patient 3, in ward 2, is called. Calling patient 1 later changes nothing.

## Understand The Problem

- An `Event` stays set once set, so it can be asked later with `is_set()`.
- A forgotten waiter is a `wait()` still sleeping for a patient who has left.

> **Note:** there is no clock here; another event plays the role of the timeout.

## Coming Up With The Solution

### Example 1: a tie

One patient waits. In a single moment the bell rings and the name is called. Both waiting tasks finish together. The loser set is empty, and `called.is_set()` is true, so the answer is seen.

**Why this example?** deciding by which task finished first would be a guess; the event tells the truth.

### Brute force

Check `called.is_set()` and `bell.is_set()` in a loop with `await asyncio.sleep(0)`. It gives right answers, but every waiting patient wakes on every turn of the loop and keeps the processor busy.

### Optimal

Wrap `called.wait()` and `bell.wait()` in two tasks and pass them to `asyncio.wait` with `FIRST_COMPLETED`. The patient sleeps until one ends. Cancel the other task and await it, so it leaves its event. Finally return `called.is_set()`: true when the call happened, also when the bell came at the same moment, and false when only the bell rang.

## Writing The Solution

Read the input, call `wait_turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * (n + k)) and the extra space is O(n).

Common mistake: leaving the losing task alive; it sleeps on for a patient who is gone.

**Race the waits, cancel the loser, and ask the event what happened.**
