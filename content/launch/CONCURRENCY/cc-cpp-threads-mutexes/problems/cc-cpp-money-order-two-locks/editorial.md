## Problem

**How do two opposite money orders use two locks without blocking each other for good?**

```text
Input       Output
3 3         75 75
100 50 10   75 75
1 2 30 5    -15 100
2 2 7 7     160
3 1 25 0
```

In the first pair office 1 loses 30 and gains 5, so it shows 75, and office 2 also shows 75. The pair inside office 2 changes nothing. Office 3 starts with 10, sends 25 and shows -15.

## Understand The Problem

- Each line starts two threads at the same moment, with the offices in opposite order.
- `add` is allowed only while the thread holds both office locks.

> **Note:** the two clerks may finish in any order, but the sum they leave behind is the same.

## Coming Up With The Solution

### Example 1: two clerks face to face

Office A holds 40 and office B holds 40. Clerk one sends 10 from A to B, clerk two sends 4 from B to A. Both call `sendMoney`. One of them gets both locks, changes both balances and lets go. The other then does the same. A ends with 34 and B with 46, whichever clerk went first.

**Why this example?** the locks are asked for in opposite orders, which is exactly where a deadlock is born.

### Brute force

Take `from.lock` and then `to.lock`. It reads well, but clerk one can hold A while clerk two holds B. Each waits for the other and the program is stuck for ever.

### Optimal

A deadlock needs a circle of waiting. `std::scoped_lock` takes several mutexes with a method that never keeps one while blocking on another that is busy: it backs off and tries again. So the circle cannot form, whatever order the offices are written in. One case remains. When `from` and `to` are one object, the same mutex would be named twice, which is not allowed for `std::mutex`. Return before locking.

## Writing The Solution

Read the input, call `sendMoney`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: locking and changing one office, unlocking, then doing the other; for a moment the money is nowhere and a reader can see it.

**Need two locks together? Name both in one `scoped_lock`, and make sure they are two different locks.**
