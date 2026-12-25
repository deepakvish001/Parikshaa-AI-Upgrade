## Problem

**How do you set up stalls that depend on each other with only a few pool threads, running ready ones side by side?**

```text
Input      Output
4 2        5 16 17 55
-1 0 0 2
5 1 2 4
```

Stall 0 runs first. It hands stalls 1 and 2 to the pool, and stall 2 later hands over stall 3. Each value is three times the parent's value plus the own cost.

## Understand The Problem

- `parent[i]` is the one stall that must finish first, so the stalls form trees.
- Only the values are printed, so any order that respects the parents gives the same line.
- A pool thread that waits cannot do other work.

> **Note:** a child may have a smaller number than its parent, so submitting in number order is not safe.

## Coming Up With The Solution

### Example 1: a chain written backwards

Let stalls 0, 1, 2 have parents 1, 2, -1 and the pool two threads. If all three are submitted and each waits for its parent, stalls 0 and 1 take both threads and stall 2 never starts. Submitting only stall 2, which then submits 1, which then submits 0, needs no waiting at all.

**Why this example?** it shows how a full pool deadlocks although there is no cycle.

### Brute force

Walking the trees in one thread gives the right values but sets up one stall at a time, and the pool is not used.

### Optimal

Build the list of children. Submit the roots. Each task reads its parent's value, which is ready because the parent submitted it, stores its own value, submits its children and counts down a `CountDownLatch` of `n`. The calling thread waits on the latch and then returns the array. Submitting also makes the parent's write visible to the child.

## Writing The Solution

Read the input, call `setUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: waiting for a `Future` or a latch inside a pool task. It works while the pool has spare threads and hangs as soon as it has none.

**In a fixed pool, submit a task when it can run, not when you first hear of it.**
