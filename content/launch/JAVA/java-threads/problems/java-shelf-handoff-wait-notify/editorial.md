## Problem

**How do two threads pass one letter at a time through a shelf?**

```text
Input     Output
4         waits
T         put hello, then took hello
P hello   put ram
P ram     took ram
T
```

The `take` arrives first and sleeps. The `put` fills the shelf and wakes it, so both finish on the second line.

## Understand The Problem

- A thread that cannot work must sleep without holding the shelf; `wait` gives the lock back.
- The bell changes nothing on the shelf.

> **Note:** being woken is only a hint to look again.

## Coming Up With The Solution

### Example 1: a bell at a full shelf

The shelf holds `a` and a clerk wants to put `b`, so he sleeps. The bell wakes him. With `while`, he sees the shelf is still full and sleeps again. With `if`, he would walk on and write `b` over `a`, and `a` would be gone.

**Why this example?** one woken thread is enough to show the difference between `if` and `while`.

### Brute force

Look at the shelf in a loop with a short sleep between looks. It gives right answers, but it wastes time and reacts late.

### Optimal

Both methods are `synchronized`, so only one thread looks at the shelf at a time. `wait()` releases that lock and sleeps; when woken it takes the lock again before going on. Test the condition in a `while`. After filling or emptying the shelf call `notifyAll()`, so that the thread on the other side can test its own condition.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: signalling only in `put`; the clerk waiting at a full shelf then sleeps for ever.

**Wait in a loop, and signal after every change.**
