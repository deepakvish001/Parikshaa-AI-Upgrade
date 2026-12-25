## Problem

**Answer when a block of flights finishes, while single flights change.**

```text
Input     Output
4 4       18
0 5       7
12 3      10
4 2
6 1
2 1 4 0
1 2 1 3
2 2 4 0
2 1 3 0
```

In the first question flight 2 arrives late at 12, so the runway waits. The rest then queue behind it and end at 18.

## Understand The Problem

- The order is fixed, so only the finish minute matters from one flight to the next.
- A question uses its own start minute `s` and changes nothing.
- Finish minutes pass 32 bits.

> **Note:** The waits can happen at several places inside a range, so sums alone are not enough.

## Coming Up With The Solution

### Example 1: two blocks of two flights

Take flights (0,5) and (12,3): total 8, done 15. Then (4,2) and (6,1): total 3, done 7. Joined: total 11 and done the larger of 15 plus 3 and 7, so 18.

**Why this example?** The wait in the left block pushes the whole right block.

### Brute force

Land the flights one by one for every question. That is up to 50000 steps each, about 2.5·10^9 in all.

### Optimal

From start s a block finishes at `max(s + total, done)`, where done is its finish on an empty runway. Two blocks in order give again such a pair: total is the sum, done is `max(left.done + right.total, right.done)`. So a segment tree stores the pair. A change rebuilds one path, and a question applies the pieces of its range from left to right.

## Writing The Solution

Read the input, call `runwayFree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:runway-free-after-a-block-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: applying the right-hand pieces of a range in reverse order. Joining is not symmetric.

**If a block acts as `max(s + x, y)`, blocks can be joined, and a segment tree can hold them.**
