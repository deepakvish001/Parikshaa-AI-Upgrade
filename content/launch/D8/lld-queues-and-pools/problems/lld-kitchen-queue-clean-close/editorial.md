## Problem

**Hand orders from waiters to cooks through a small queue that can be closed without losing an order.**

```text
Input    Output
6 2      -
take     2:in 1:11
put 11   3:in
put 12   4:in
put 13   -
put 14   6:12 5:in
take
```

Call 1 sleeps on the empty queue and gets 11 from call 2. Call 5 finds two orders inside and sleeps, until call 6 takes 12 and makes room.

## Understand The Problem

- `put` and `take` sleep for different reasons, but both must also react to closing.
- Closed does not mean empty: what was accepted will be cooked.
- Many threads can sleep at the same moment, waiters or cooks.

> **Note:** Whoever calls `put` never sees a lock. All the waiting lives inside the class, so no caller can forget it.

## Coming Up With The Solution

### Example 1: closing time with one order inside

The limit is 1. A waiter puts 40, a second one sleeps with 41. The kitchen closes: the second waiter wakes, sees the flag and gets `False`. A cook takes 40, the next cook gets `None` and goes home.

**Why this example?** It shows both answers to closing: new orders are refused, old ones are still given out.

### Brute force

Without threads one loop could keep a list of the sleeping calls and try all of them after each change. That explains the rules, but in a real kitchen each caller is a thread and must sleep by itself.

### Optimal

The queue owns three things: the orders, a flag and the condition. Each method takes the lock, sleeps in a `while` on its own condition, does its small change and wakes the others. `put` asks after the sleep whether the queue is closed; `take` asks whether an order is there. Because data and lock are in one class, every rule stands in one place.

```text
  waiter threads            OrderQueue             cook threads
  put(order) ------->  put, take, close  -------> take()
                        _orders  (at most limit)
                        _closed
                             |
                             | one lock, one place to sleep
                             v
                           cond
```

## Writing The Solution

Make one `OrderQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, and one look for each thread that is woken and the extra space is O(limit).

Common mistake: Letting `take` look at the closed flag first. It works all day, and the last orders of the evening disappear.

**Closing stops what comes in, not what is already inside.**
