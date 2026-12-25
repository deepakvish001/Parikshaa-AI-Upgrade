## Problem

**How do you keep a lock safe when the work inside it can throw, and when one locked method calls another?**

```text
Input      Output
10 3       1@1
S 4        2@2 3@2
B 2 3 10   4@1 5@1
S 2 + 1
```

In the bag each stamp happens with two holds: one from `sendBag` and one from `send`. The rival waits for the lock and stamps after the request.

## Understand The Problem

- `t@h` shows the ticket and the number of holds at that moment.
- A jam must leave both the ticket and the lock as they were before.
- A rival parcel cannot enter while this thread still has a hold.

> **Note:** each `lock()` is matched by one `unlock()`.

## Coming Up With The Solution

### Example 1: a jam in the middle of a bag

Limit 3 and a bag of weights 2 and 7. `sendBag` locks (1 hold), `send(2)` locks (2 holds), stamps ticket 1 and unlocks (1 hold). `send(7)` locks, the machine jams, the `finally` of `send` unlocks, and then the `finally` of `sendBag` unlocks. The lock is free and the next ticket is 2.

**Why this example?** two `finally` blocks undo two holds while the exception travels up.

### Brute force

Catching the exception and unlocking by hand works only if every path is covered. A new exception type or an early `return` can slip past and leave the lock held, and then every other window waits for ever.

### Optimal

Write `lock.lock()` just before a `try`, and `lock.unlock()` in its `finally`. Increase the ticket only after `stamp` returns. In `sendBag` take the lock around the whole loop. The lock is reentrant, so the inner `lock()` in `send` succeeds at once and raises the hold count. The lock becomes free only when the count returns to zero.

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total parcels) and the extra space is O(1).

Common mistake: unlocking on the normal path only, or leaving `sendBag` without its own lock because `send` already locks. Then a rival slips in between two parcels of the bag.

**Lock, try, finally unlock; one unlock for every lock.**
