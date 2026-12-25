## Problem

**After every session, print the k-th largest page number so far.**

```text
Input               Output
3 6                 -1
40 10 30 20 50 30   -1
                    10
                    20
                    30
                    30
```

The first two answers are -1 because three sessions are needed. Then the third best goes 10, 20, 30, 30.

## Understand The Problem

- Equal values count separately.
- The line can only stay or go up.
- Fewer than `k` sessions gives `-1`.

> **Note:** A value that has left the best k never returns.

## Coming Up With The Solution

### Example 1: the best two

k = 2 and the pages are 4, 9, 7. After 4 print -1. After 9 the line is 4. After 7 the best two are 9 and 7, so 4 leaves and the line is 7.

**Why this example?** A new middle value pushes out the old line.

### Brute force

Sort everything after each session. With 100000 sessions this repeats billions of work.

### Optimal

Only the k largest can matter, and the one you ask for is the smallest of them. A min-heap gives that at its top. Push the new value and pop if there are more than k. When the heap has k values, the top is the answer.

## Writing The Solution

Make one `PrizeLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:reading-app-kth-best-score-run]]

The time complexity is O(log k) per session and the extra space is O(k).

Common mistake: using a max-heap of size k, which removes the wrong end.

**For the k-th largest, keep k values and look at the smallest.**
