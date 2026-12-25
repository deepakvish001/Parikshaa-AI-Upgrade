## Problem

**How do `k` threads share `m` machines and still use the machines together?**

```text
Input   Output
1       washed 18 peak 2 shared no
2 3
5 6 7
```

Two students take the two machines. The third finds none free and sleeps until one comes back, so at most two wash at once and all 18 minutes are done.

## Understand The Problem

- The list of free machines is shared data.
- `run` is the slow part and needs no shared data.
- A waiting student must be woken when a machine returns.

> **Note:** a mutex should cover the shared data, not the work done with what was taken.

## Coming Up With The Solution

### Example 1: two machines, three students

Machines 0 and 1 are free. Asha locks, takes 1 and unlocks. Ravi locks, takes 0 and unlocks. Both wash together. Meena locks, sees the list empty and sleeps, which frees the mutex. Asha finishes, locks again, returns 1, wakes Meena and unlocks. Meena takes 1.

**Why this example?** every step shows who holds the lock.

### Brute force

Holding the lock through the whole wash is safe, yet the other machines stand idle and `k` washes take `k` times as long.

### Optimal

Make a `unique_lock`, wait until the free list is not empty, take a number and call `unlock()`. Run the wash. Call `lock()` again, put the number back and `notify_one`: one machine came back, so one sleeper is enough, and they all wait for the same thing. A `lock_guard` cannot do this, because it has no `unlock()` and cannot be given to `wait`.

## Writing The Solution

Make one `LaundryRoom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * m) and the extra space is O(m).

Common mistake: forgetting the notify; a test with more students than machines then never ends.

**Lock to take, unlock to work, lock to return, then wake someone.**
