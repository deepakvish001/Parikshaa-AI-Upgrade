## Problem

**Which lock lets many read, one write alone, puts writers first in order, and survives a writer who gives up?**

```text
Input   Output
5       R1 waiting 0
R       R1 R2 waiting 0
R       R1 R2 waiting 1
W       R2 waiting 1
L 1     W3 waiting 0
L 2
```

Readers 1 and 2 are inside together. Writer 3 must wait while anyone reads, so the chart is handed over only after `L 2`.

## Understand The Problem

- A waiting writer changes what a new reader may do, even while other readers are inside.
- An interrupted writer must leave no trace.

> **Note:** waking is not entering; every woken thread must test its condition again in a `while` loop.

## Coming Up With The Solution

### Example 1: a writer called away

Reader 1 is inside. Writer 2 calls and joins the queue. Readers 3 and 4 find the queue not empty and wait. Now writer 2 is interrupted. Its `finally` removes the ticket and wakes everybody. Readers 3 and 4 look again: nobody writes, the queue is empty, so they join reader 1.

**Why this example?** without the wake-up they would wait until reader 1 left, or for ever.

### Brute force

One ordinary lock for everyone is safe and short, but two nurses can then never read together, so the printed inside list is wrong from the second reader on.

### Optimal

Keep three things: the number of readers inside, a flag for a writer inside, and a queue of tickets of waiting writers. A reader waits while the flag is set or the queue has a ticket. A writer adds a ticket and waits until its ticket is at the head and nobody is inside. In a `finally` it removes the ticket and calls `notifyAll()`, both after success and after an interrupt. `endWrite` and the last `endRead` also wake all.

## Writing The Solution

Make one `ChartLock`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * p) and the extra space is O(p).

Common mistake: checking only the flag in `startRead`, or using the library read-write lock in fair mode, which serves by arrival and lets an earlier reader pass a later writer.

**Who is waiting is part of the state, and leaving the wait changes it.**
