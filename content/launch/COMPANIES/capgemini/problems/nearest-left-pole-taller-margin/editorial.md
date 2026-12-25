## Problem

**For every pole, report the nearest pole on its left that is at least `d` taller.**

```text
Input           Output
6 3             0 1 0 3 1 0
10 6 8 4 7 12
```

Pole 2 of height 6 needs 9, and pole 1 has 10. Pole 4 of height 4 needs 7, and pole 3 has 8. Pole 5 needs 10 and must reach back to pole 1.

## Understand The Problem

- Only poles to the left count, and the nearest good one wins.
- The difference must be at least `d`; exactly `d` is enough.
- The answer is a pole number starting from 1, and 0 means none.

> **Note:** The nearest taller pole is not always the answer, because it may be taller by less than `d`.

## Coming Up With The Solution

### Example 1: a wire that skips two poles

Take `d` = 3 and heights 12, 7, 8, 6. The last pole needs 9. Pole 3 has 8 and pole 2 has 7, so both are too short, and the wire goes to pole 1. The stack before pole 4 holds poles 1 and 3, with heights 12 and 8.

**Why this example?** Pole 2 disappears from the stack, since pole 3 is nearer and taller, yet pole 1 remains below.

### Brute force

From each pole, walk to the left until a pole is tall enough. When none is, this is about 5 billion steps for 100000 poles.

### Optimal

A pole that has a later pole at least as tall can never be chosen again, so remove it. What remains is a stack with strictly falling heights from bottom to top. The poles with height at least `h[i] + d` form the bottom part of this stack, so binary search finds the topmost of them, which is the nearest. After answering, pop the poles not taller than pole `i` and push it. Each pole is pushed and popped once.

## Writing The Solution

Read the input, call `wirePoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-left-pole-taller-margi-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping poles until one is tall enough. A later, shorter pole may need a pole that you threw away.

**Pop only what is useless for everyone; search the rest without removing it.**
