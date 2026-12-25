## Problem

**Find the longest run of hours whose units, after one free block of `k` hours, fit the budget.**

```text
Input           Output
7 2 6           5 2
4 2 1 6 5 2 3
```

Hours 2 to 6 need 16 units. The block with 6 and 5 is free, which leaves 5. Every run of 6 hours needs more than 6 from the generator.

## Understand The Problem

- The free hours are next to each other, so they are not simply the `k` largest hours.
- A run of `k` hours or fewer costs nothing.
- Sums pass 32 bits.

> **Note:** When the run gets one hour longer, its sum grows by that hour, but its best block grows by at most that much. So the generator's share never falls.

## Coming Up With The Solution

### Example 1: a large block that the run leaves behind

Take `k` = 2, budget 3 and hours 9 9 1 1 1 1 1. From hour 1 the battery covers 9 9 and three more hours of 1 fit: length 5. From hour 2 the best block is only 10, and 9 1 1 1 1 1 needs 4 after it. So hours 1 to 5 win.

**Why this example?** The best block changes as the left end moves.

### Brute force

Try every first and last hour and keep the best block on the way. This is about 5 billion steps at the largest size.

### Optimal

Because the cost never falls when the run grows, move the right end forward and push the left end only while the cost is over the budget. For the best block, keep block starts in a deque with falling sums: a new block removes all weaker ones at the back, and starts left of the window leave from the front. Each start enters and leaves once, so the work is linear.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-battery-block-longest-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping one running maximum of block sums. It stays large after that block is gone.

**A window works when you can show the cost never falls as it grows.**
