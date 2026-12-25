## Problem

**How can two threads, each seeing only its own sorted list, call all values in one sorted order?**

```text
Input     Output
3 2 5 9   A2 B4 A5 B6 B8 A9
3 4 6 8   A2 B4 A5 B6 B8 A9
```

The first sorter calls 2, then 4 belongs to the second, then 5 to the first, and so on, whichever starts first.

## Understand The Problem

- A thread cannot decide by its own list alone.
- The other one may not have started, so no answer yet means wait.
- An ended stack must be announced, or the other waits for ever.

> **Note:** ties always favour the first sorter.

## Coming Up With The Solution

### Example 1: one stack runs out first

First holds 3 and 9, second holds 4. The first shows 3 and waits; the second shows 4 and sees 3 is smaller, so it waits. The first calls 3, then shows 9. Now the second calls 4 and finishes, telling the first. The first calls 9.

**Why this example?** the second finished early and the first still moved on.

### Brute force

One thread with both lists is the plain merge, but each sorter owns its stack and the output must come from its own thread. Sleeping for a while before each call is only a guess.

### Optimal

Both methods are synchronized on one object. A sorter writes its top value, marks it as shown and calls `notifyAll`. It waits until the other has finished, or has shown a value that lets it go: at least as large for the first sorter, strictly larger for the second. After its call it clears its mark. When its stack ends it sets done and wakes the other.

## Writing The Solution

Make one `Merger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: forgetting to mark done, or comparing before the other has shown a value at all.

**A thread may act only on facts, and a finished partner is a fact it must be told.**
