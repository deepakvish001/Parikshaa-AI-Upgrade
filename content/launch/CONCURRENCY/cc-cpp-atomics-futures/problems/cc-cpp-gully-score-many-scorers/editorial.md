## Problem

**How do several scorer threads update one scoreboard without losing a ball?**

```text
Input   Output
2 4     10 1 4 1 2
1 4
2 6
1 -1
2 0
```

In sample 1 the four balls give 4 and 6 runs, one wicket and one dot ball, so the line is `10 1 4 1 2`.

## Understand The Problem

- All threads share the same five counters.
- The order of the balls does not matter, only that none is lost.

> **Note:** an atomic counter makes one operation indivisible, not two operations together.

## Coming Up With The Solution

### Example 1: two scorers and one counter

Let `runs` be 7. Scorer A reads 7 and scorer B also reads 7. A writes 7 + 4 = 11. B then writes 7 + 2 = 9, and the four runs of A are gone. With `fetch_add`, A turns 7 into 11 in one step, and B turns 11 into 13.

**Why this example?** it shows that both reads happened before either write, which is the whole problem.

### Brute force

One mutex around the function is correct, but every scorer waits for the others even when they touch different counters.

### Optimal

Each counter only needs to be added to, so one read-modify-write operation per update is enough. `fetch_add`, `++` and `+=` read the old value, add and write it as one step. Two threads can never both work from the same old value. The function needs no lock at all.

## Writing The Solution

Read the input, call `recordBall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `runs.store(runs.load() + result)`, which looks atomic because the type is atomic, but is two separate steps.

**An atomic type helps only when the whole update is one atomic operation.**
