## Problem

**For every start on the ring, count the shops the collector passes before he cannot pay.**

```text
Input       Output
4           1 0 4 0
3 -5 4 -1
```

From shop 1 the bag is 3 and would then be -2, so the count is 1. From shop 3 the bag is 4, 3, 6, 1, a full round.

## Understand The Problem

- The bag starts empty at whatever shop he starts from.
- Zero is allowed; only a negative bag ends the round.
- No count is larger than `n`.

> **Note:** Totals reach about 2·10^14, so they need 64 bits.

## Coming Up With The Solution

### Example 1: three shops

Take 1, -2, 3. Written twice the totals are 0, 1, -1, 2, 3, 1, 4. Start 1 stands at total 0, and the first smaller total is -1, two steps on, so it passes 1 shop. Start 3 stands at -1 and nothing later is smaller, so it passes all 3.

**Why this example?** It shows one start that fails early and one that wraps around.

### Brute force

Walk from every start until the bag goes negative. When he rarely runs out, that is 10^10 steps.

### Optimal

The bag after some shops is the difference of two running totals. So from start `s` the round ends at the first total after `s` that is strictly smaller than the total at `s`. Write the ring twice, scan the totals from the right and keep a stack of increasing candidates. The top after popping is the next smaller one. Cap the answer at `n`.

## Writing The Solution

Read the input, call `stopsFromEach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:the-collectors-round-of-shops-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: popping with `>` instead of `>=`, which treats an empty bag as a failure.

**A walk that stops below its starting level is a next-smaller-element question.**
