## Problem

**How can the same barrier hold a crew together round after round?**

```text
Input     Output
3 2       38
5 10 20   41
```

Three workers add 6, 11 and 21 in the first round, so the board shows 38. In the second round each adds one more, giving 41.

## Understand The Problem

- No worker may return from `arrive` before the last one of that round has called it.
- Exactly one caller per round gets `true`.

> **Note:** the same workers come back at once, while others may still be asleep.

## Coming Up With The Solution

### Example 1: the fast worker returns

Take a crew of two. Asha arrives and sleeps. Ravi arrives, completes the round and wakes her. Ravi runs ahead and calls `arrive` again before Asha has woken. The count is now 1 once more. If Asha waits for the count to be zero, she keeps sleeping, and Ravi waits for her: both are stuck. If she waits for the round number to differ, she sees it has changed and leaves.

**Why this example?** it is the case that breaks the obvious solution.

### Brute force

Count arrivals, wait until the count reaches `k`, and never reset. The first round is right and every later round lets workers straight through.

### Optimal

Keep the count and a generation number under one mutex. A caller remembers the generation, then adds itself. The last one resets the count, raises the generation, calls `notify_all` and returns `true`. Everyone else waits until the generation differs from the remembered one. Resetting the count cannot confuse the sleepers, because they never look at it.

## Writing The Solution

Make one `CrewBarrier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * k) and the extra space is O(1).

Common mistake: waiting on the count; the next round changes it before the old sleepers have read it.

**A reusable barrier waits for a new round, not for a number of people.**
