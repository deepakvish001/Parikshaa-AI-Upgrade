## Problem

**Choose the starting minutes of equal batches so that the largest delay is smallest.**

```text
Input   Output
3 5     1
0 20
3 8
9 13
```

Batch 3 comes at minute 9 and needs 5 minutes, so it is at least 1 minute late. The other two can be in time, so the answer is 1.

## Understand The Problem

- A batch cannot be stopped once it has started.
- The dryer may wait although batches are ready.
- A delay is never below 0.

> **Note:** All batches take the same `p` minutes. With different lengths, this question is a hard one.

## Coming Up With The Solution

### Example 1: two urgent batches

Let `p = 4`. A patient batch comes at 0, and two urgent ones come at 2 with deadline 10. Pack the urgent ones backwards from 10: they start at 6 and at 2. The first starts at 2, which is less than 2 + 4, so nothing may start strictly between 2 - 4 = -2 and 2. So the patient batch cannot start at 0.

**Why this example?** One urgent batch alone would allow a start at 0, two together do not.

### Brute force

Trying all orders is `n!`, hopeless even for 20 batches.

### Optimal

Search the delay by halving, since a larger delay is never harder. For one delay, go through the arrivals from the last to the first. For each deadline, pack the batches seen so far backwards, always as late as allowed. Let `c` be the smallest first start. If `c` is before the arrival `t`, the delay fails. If `c < t + p`, a batch that starts strictly between `c - p` and `t` would end after `c` and break this packing, so the region is forbidden for everyone. Later packings jump to its left end. When no check fails, starting the most urgent ready batch outside the regions meets every deadline.

## Writing The Solution

Read the input, call `leastDelay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinnamon-dryer-equal-batches-run]]

The time complexity is O(n^2 log(answer range)) and the extra space is O(n).

Common mistake: Looking only at the next urgent batch before a start.

**Sometimes the greedy is right only after you know when it must not act.**
