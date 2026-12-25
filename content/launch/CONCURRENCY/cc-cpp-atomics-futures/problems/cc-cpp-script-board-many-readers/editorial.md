## Problem

**How can readers look at a board together while a writer still gets it alone?**

```text
Input      Output
3 3        look 10 30 together 2
10 20 30   add 35
L 2 1 3    saw 75 now 6 34
A 3 2 5
T 1 3 4
```

The two readers overlap, the three additions all count, and the total seen during the move is the finished one, 75.

## Understand The Problem

- `look` calls may overlap each other but never a `change`.
- `change` calls never overlap anything.
- A change that moves a number has a middle state that nobody may see.

> **Note:** `look` is `const`, yet it has to lock the mutex.

## Coming Up With The Solution

### Example 1: a move watched by one reader

Take the board `8 2`. A writer moves 3 from position 1 to position 2. It locks the mutex for itself and first makes the board `5 2`. A reader calls `look` now and asks for a shared lock. The mutex refuses, so the reader sleeps. The writer makes the board `5 5` and unlocks. The reader wakes and sees the total 10, the same as before the move.

**Why this example?** the half state `5 2` with total 7 was never visible.

### Brute force

A single `std::mutex` in both functions gives right numbers. But readers then stand in a queue although reading together is harmless, and here the statement asks that they overlap. With many readers this queue is the whole cost.

### Optimal

Keep one `std::shared_mutex` next to the cells. `look` creates a `std::shared_lock`, which many threads may hold at once. `change` creates a `std::unique_lock`, which only one thread may hold, and only when no shared lock is held. Both locks are released by their destructors, also when `f` throws. Declare the mutex `mutable`.

## Writing The Solution

Make one `CallBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(n).

Common mistake: taking a shared lock in `change` because it compiles; two writers then read the same old value and one addition disappears.

**Share the lock to read, own it to write.**
