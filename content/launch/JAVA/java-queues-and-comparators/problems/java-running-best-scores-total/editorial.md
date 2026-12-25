## Problem

**After each new score, how much do the k highest scores add up to?**

```text
Input   Output
3 2     5
5 1 7   6
        12
```

With `k = 2` the first two scores are simply added: 5, then 6. The third score 7 is higher than 1, so 1 leaves and the total is 12.

## Understand The Problem

- "Highest" counts repeats: two equal scores fill two places.
- With fewer than `k` scores, the total covers all of them, negatives too.

> **Note:** the total can reach 60000 million, so it needs a `long`.

## Coming Up With The Solution

### Example 1: a weak latecomer

Take `k = 2` and the scores 6, 8, 3. After 6 and 8 the queue holds both and the total is 14. Offer 3 and add it: 17. The queue now has three, so poll the head, which is 3 itself, and subtract: 14 again.

**Why this example?** the newcomer was the weakest, and offering first then polling handles that without any `if`.

### Brute force

Keep every score and sort them all after each arrival. For 60000 scores that is about 60000 sorts of a long list, far beyond the limit.

### Optimal

Only the best `k` can ever matter, because a score that has dropped out can never come back: new scores only push the bar up. A `PriorityQueue` with its natural order keeps the smallest at the head, which is exactly the weakest of the chosen ones. For each score: offer it, add it to the total, and if the size is now `k + 1`, poll and subtract what came out. Each step costs the logarithm of `k`, and the total is never computed from scratch.

## Writing The Solution

Make one `BestTotal`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: polling before offering, when the queue is full. That removes a good score even when the new one is worse.

**For the k largest, keep a min-heap: the head is the one to beat.**
