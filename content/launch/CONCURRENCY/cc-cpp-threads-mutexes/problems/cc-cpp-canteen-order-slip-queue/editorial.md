## Problem

**How do you build a queue that many threads can use, where taking from an empty queue waits?**

```text
Input      Output
5          4
1 4        7
1 7        empty
2          left
3          cooked 50 60 70
3          order ok
2 3
50 60 70
```

The script pushes 4 and 7, so `pop` gives 4, the next call gives 7 and the last finds nothing. Then two cooks wait on an empty queue and receive 50, 60 and 70.

## Understand The Problem

- `pop` waits, `tryPop` does not.
- The queue is shared by every function, so each one locks.
- A cook may wake while the queue is still empty.

> **Note:** checking that the queue is not empty and taking the front must happen under one lock.

## Coming Up With The Solution

### Example 1: a cook woken for nothing

A cook calls `pop` on an empty queue and sleeps, which releases the mutex. Something wakes him. He checks: still empty, so he sleeps again. The counter pushes 12 and notifies. He wakes, checks, finds a slip, and takes 12 while holding the lock.

**Why this example?** it has the two cases, a false wake-up and a real one.

### Brute force

`pop` could call `tryPop` in an endless loop. The answers are right, but every waiting cook keeps a processor core busy for nothing.

### Optimal

Keep a `deque` and a mutex. `push` locks, adds at the back and calls `notify_one`, since one new slip serves one cook. `pop` takes a `unique_lock`, waits with the predicate `!slips.empty()`, then takes the front. `tryPop` locks, returns `false` when empty, and never waits.

## Writing The Solution

Make one `OrderQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + p) and the extra space is O(q + p).

Common mistake: writing `if (slips.empty()) wait(lock);` and then taking the front. After a false wake-up there is nothing to take.

**Wait while empty, in a loop, and notify after you push.**
