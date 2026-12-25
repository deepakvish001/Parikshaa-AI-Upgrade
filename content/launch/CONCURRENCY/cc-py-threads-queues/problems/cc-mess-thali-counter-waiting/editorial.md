## Problem

**How does a thread sleep until the counter holds enough thalis for it?**

```text
Input   Output
4       0
T 2     1
A 1     2 1
A 3     1 2
T 1
```

Student 1 wants 2 and finds none, so it sleeps. One thali does not help. After three more there are 4; it takes 2. Student 2 then takes 1 at once, leaving 1.

## Understand The Problem

- The count changes only through your two methods.
- A woken thread gets the lock again, but nothing says its wish can now be met.

> **Note:** `wait` gives up the lock while the thread sleeps and takes it back before returning.

## Coming Up With The Solution

### Example 1: one sleeper, two small additions

A student wants 4. The cook adds 2 and wakes everyone. The student checks again, finds only 2, and sleeps once more. The cook adds 2 more. Now the check says 4 is enough, so the student takes all four and the counter is empty.

**Why this example?** the first wake-up was useless, and only a second check noticed it.

### Brute force

Look at the count again and again without sleeping. It burns the processor and holds up everyone else; the condition exists so that a thread can sleep until something changes.

### Optimal

Keep the count in the object and guard it with `cond`. `take` enters `with cond`, loops while the count is below `k`, calls `wait` inside the loop, and then subtracts. `add` enters `with cond`, adds, and calls `notify_all`. Every sleeper then checks its own need. Waking only one is not enough, because the one woken may need more while another would fit.

## Writing The Solution

Make one `ThaliCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: writing `if` in place of `while`, using `notify` instead of `notify_all`, or testing only whether the counter is empty.

**A wake-up is a hint to look again, never a promise.**
