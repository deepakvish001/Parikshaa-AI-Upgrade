## Problem

**How do many threads add to one total without losing any addition?**

```text
Input   Output
2       12
2 3 4
1 5
```

Three plates and four plates come from counter 0 and five from counter 1. Whatever order the threads run in, the total must be 12.

## Understand The Problem

- `add` reads the old total and then writes a new one.
- All threads share one object, so they must share one mutex.
- `total()` reads the same data, so it takes the lock as well.

> **Note:** a mutex protects nothing by itself; it works only if every thread that touches the data locks the same one.

## Coming Up With The Solution

### Example 1: two counters, one old value

The total is 0. Counter 0 reads 0. Before it writes, counter 1 reads 0 too. Counter 0 writes 6, counter 1 writes 9. The total says 9 although 15 plates were handed out. With a lock, counter 1 cannot read until counter 0 has written 6, so it writes 15.

**Why this example?** it is the exact moment a lock has to close.

### Brute force

Running the counters one after another is correct, but then there is no point in having several counters: everything waits for everything.

### Optimal

Put a `Mutex` inside the class. At the top of `add`, make a `lock_guard<Mutex>`: its constructor locks and its destructor unlocks when the function ends. The read and the write are then one step for every other thread. The threads still run together; only this short part is done in turns.

## Writing The Solution

Make one `TokenCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total adds) and the extra space is O(1).

Common mistake: locking the read and the write separately. Each call is protected, yet the pair is not, and the old value can still be used twice.

**Lock the whole read and write, with the same mutex every time.**
