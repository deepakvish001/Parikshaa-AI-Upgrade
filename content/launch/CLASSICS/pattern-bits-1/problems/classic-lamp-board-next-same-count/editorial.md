## Problem

**For each number, find the nearest larger and nearest smaller 30-bit numbers with as many ones.**

```text
Input             Output
4                 9 5
6 8 7 805306368   16 4
                  11 -1
                  -1 671088640
```

For 6 the two ones can move to give 9 above and 5 below. 8 has one lamp, so it goes to 16 or 4. 7 is already the smallest with three ones.

## Understand The Problem

- Only the positions of the ones change; their count stays.
- The board stops at bit 29, so a larger pattern may not exist.
- The two answers are independent, and either can be `-1`.

> **Note:** The call must not walk over the numbers in between. The gap can be hundreds of millions wide.

## Coming Up With The Solution

### Example 1: a number with a block of ones

Take `10110`, which is 22. The lowest block of ones is `11` at bits 1 and 2. Its top 1 moves up to bit 3, and the other 1 drops to bit 0, giving `11001`, which is 25.

**Why this example?** It shows both moves of the step: one 1 goes up, the rest of its block goes down.

### Brute force

The first idea is to count up one by one from `x` and count the ones of each number, then do the same downward. For a single lamp at bit 28 that is about 268 million steps for one question, and there are 30000 questions.

### Optimal

`low = x & -x` is the lowest set bit. Adding it clears the lowest block of ones and sets the 0 just above the block. The count of ones is now short by the block length minus one. `(carried ^ x) >> 2`, divided by `low`, is exactly that many ones at the bottom. The smaller side is a mirror: flip the 30 bits, so ones and zeros swap, take the next larger value, and flip back. If a result needs bit 30, it does not exist.

## Writing The Solution

Read the input, call `lampNeighbours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-lamp-board-next-same-c-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: putting the leftover ones at the bottom when going down. Going down, they must stay as high as possible, just under the moved 1.

**Move one bit as little as possible, then arrange everything below it to stay close.**
