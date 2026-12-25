## Problem

**Explain two long logs by pairs and lost blocks with the smallest cost, or say that it is above the limit.**

```text
Input         Output
6 5 3 2 1 8   7
sscclb
sslbb
```

The block `cc` costs 4 and the last `b` of B costs 3. All other metres pair for free, so the total is 7.

## Understand The Problem

- Every metre of both logs lies in exactly one pair or one lost block.
- One block of 5 metres pays `open` once, five blocks pay it five times.
- The answer is `-1` only when the smallest cost is above `limit`.

> **Note:** The logs are long but the limit is at most 500. The state should use the limit.

## Coming Up With The Solution

### Example 1: one lost metre

Let A be `abcd`, B be `abd`, change 2, open 1, step 1. With cost 0 the free slide reaches metre 2 of both logs. With cost 2 you can lose `c` of A and stand at 3 in A and 2 in B. The letter `d` is equal, so you slide to 4 and 3, the end of both. The answer is 2.

**Why this example?** All the work is one jump between two free slides.

### Brute force

The full table has n · m cells, that is 1.6 · 10^11.

### Optimal

Turn the table around. For a cost `c` and a difference `d = i - j`, store the largest `i` you can reach. Further is never worse: take any plan from the earlier point and drop its first pair of letters, and it does not get dearer. The difference is at most `(limit - open) / step`, so there are about `limit²` states. An open block is a promise of cheap metres, so it needs its own number in each log.

## Writing The Solution

Read the input, call `matchCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-borehole-rock-logs-run]]

The time complexity is O(n + limit^2) moves, plus the free slides and the extra space is O(limit^2).

Common mistake: keeping an open block only when it is the furthest point. A nearer point inside a block can win, because its next metre is cheaper.

**When the answer is small and the positions are large, ask how far each cost can go.**
