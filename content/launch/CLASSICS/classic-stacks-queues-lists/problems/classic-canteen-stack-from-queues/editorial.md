## Problem

**Make a last-in, first-out stack out of a first-in, first-out queue.**

```text
Input    Output
7        9
push 4   9
push 9   no
top      4
pop      yes
empty
pop
empty
```

After pushing 4 and 9 the queue is kept as 9, 4, so the front is always the newest token.

## Understand The Problem

- A queue only shows its oldest item.
- At most 3000 calls, so one pass over the queue per call is fine.
- An empty stack answers -1.

> **Note:** The order inside the queue is yours to choose, as long as you use only the four operations.

## Coming Up With The Solution

### Example 1: three tokens

Push 1: queue 1. Push 2: queue 1, 2, rotate once to 2, 1. Push 3: queue 2, 1, 3, rotate twice to 3, 2, 1. Now pops give 3, 2, 1.

**Why this example?** With three values one rotation is not enough, so it shows why all older values move.

### Brute force

Push at the back, and for every top or pop move all other values to a second queue. That is one pass per call, a few million moves at most, so it is accepted too.

### Optimal

Do the work at push time. Add `x`, then `size - 1` times pop the front and push it back. The newest value is now in front, so `pop`, `top` and `empty` are single steps. All pushes together cost at most about 4.5 million moves.

## Writing The Solution

Make one `MyStack`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-canteen-stack-from-que-run]]

The time complexity is O(n) for push, O(1) for pop, top and empty and the extra space is O(n).

Common mistake: Keeping a separate variable for the top and not updating it after a pop.

**One side pays a pass; pick push when reading is more common.**
