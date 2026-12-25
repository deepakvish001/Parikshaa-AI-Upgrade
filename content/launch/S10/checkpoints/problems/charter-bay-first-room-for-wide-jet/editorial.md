## Problem

**For each question, find the first minute at which the free block holding stand `x` has at least `k` stands.**

```text
Input    Output
6 2 4    1 0 2 -1
011010
5 3
5 3
1 1
3 2
2 1
```

Freeing stand 5 makes the block 4..6, which answers the question about stand 5 and length 3 at minute 1. Freeing stand 3 makes 3..6, which answers stand 3 with length 2 at minute 2.

## Understand The Problem

- `k` free stands next to each other that include `x` exist exactly when the free block of `x` has size at least `k`.
- Free blocks only grow, because no aircraft arrives.
- All questions are known before we start, so we may answer them in any order.

> **Note:** A taken stand has no block yet. Its questions simply wait on it until it is freed.

## Coming Up With The Solution

### Example 1: a row of five stands

Take the row 11011 with one departure, stand 2. At minute 0 only stand 3 is free, so questions with k = 1 on stand 3 get 0. Minute 1 frees stand 2, the block is 2..3, and questions on stand 2 or 3 with k up to 2 get 1. A question (2, 3) stays at -1.

**Why this example?** One departure answers several questions together, and some never get an answer.

### Brute force

After every departure, look at every waiting question and walk its block left and right. With 40000 departures, 40000 questions and long blocks, that is far too much work.

### Optimal

Union-find holds the free blocks and their sizes. Each block also holds a min-heap of the questions whose stand lies in it, ordered by `k`. Start with every question on the heap of its own stand. Free the stands one by one, first those free at the start (minute 0). Join with free neighbours, pour the smaller heap into the larger one, then pop while the smallest `k` is at most the block's size; the current minute is the answer. Each question moves only into a heap at least twice as large, so the total work is small.

## Writing The Solution

Read the input, call `firstRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:charter-bay-first-room-for-wid-run]]

The time complexity is O((n + q log q) log n) and the extra space is O(n + q).

Common mistake: Popping just one question after a departure, or forgetting that the departure may join two blocks.

**When things only merge, let the questions travel with the merged groups.**
