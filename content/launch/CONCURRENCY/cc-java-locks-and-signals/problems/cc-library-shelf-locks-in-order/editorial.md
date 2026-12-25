## Problem

**How do several librarians lock several shelves each without ever blocking each other for ever?**

```text
Input           Output
4 3             W ok
W 2 1 3 2 0 1   T false
T 1 3 2 0 3     T true
T 1 3 2 0 2     2 2 1 1
```

The first round works although both lists hold shelf 1. In the second, shelf 3 is held by someone else, so `tryWork` gives up. In the third both wanted shelves are free.

## Understand The Problem

- `ids` come in any order, and the order you lock in is your choice.
- `tryWork` must leave no lock behind when it says `false`.
- One lock for everything is safe but too coarse: separate jobs must run together.

> **Note:** a deadlock needs a circle, each thread holding one lock and waiting for the next.

## Coming Up With The Solution

### Example 1: two lists, opposite orders

Librarian A wants `[2, 0]`, B wants `[0, 2]`. Locking as written, A takes 2 and B takes 0, and both wait for ever. Sorted, both want 0 first. One gets it, the other waits there holding nothing, so the first can also take 2, finish, and release.

**Why this example?** with one order for everyone the waiting never closes into a circle.

### Brute force

Keep a single lock for the whole library. It is three lines and cannot deadlock, but a job on shelf 0 makes a job on shelf 7 wait, which the task forbids.

### Optimal

Copy and sort `ids`. In `work`, call `lock()` shelf by shelf and count the successes; in a `finally` block unlock that many, newest first. `tryWork` is the same with `tryLock()`, returning `false` at the first refusal; `finally` still runs and frees what was taken.

## Writing The Solution

Make one `Librarian`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s) and the extra space is O(s).

Common mistake: unlocking only after the job, without `finally`, or returning `false` from `tryWork` while still holding some locks.

**One order for all, and every lock you take has an unlock that cannot be skipped.**
