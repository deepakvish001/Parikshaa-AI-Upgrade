## Problem

**Send every hand to one stage so that travel plus tea is as small as possible.**

```text
Input   Output
4 2     41
3 10
1 0
0 0
2 -1
5 1
```

Stage 1 takes hands 1, 2 and 3 and stage 2 takes hand 4. Travel is 4 and tea is 37, so the total is 41.

## Understand The Problem

- `d[i][j]` is paid once if hand i goes to stage j.
- The tea of a stage depends only on how many hands it holds, not on which ones.
- One hand with no allowed stage makes the whole answer -1.

> **Note:** An edge has a fixed cost per unit, so a bill of k squared cannot sit on one edge. It has to be cut into pieces.

## Coming Up With The Solution

### Example 1: two hands, two stages

Take rates 5 and 5 and travel rows 0, 1 and 0, 100. Alone, hand 1 takes stage 1 for 5. Now hand 2 would pay 15 on stage 1 or 105 on stage 2. Moving hand 1 to stage 2 costs 6 and frees stage 1 for hand 2, total 11 instead of 20.

**Why this example?** The first choice looked best and had to be undone later. A flow network undoes choices through its reverse edges.

### Brute force

Try each allowed stage for each hand and price every plan. That is up to 20 to the power 80 plans.

### Optimal

The k-th person on stage j adds `c[j] * (2k - 1)` to its bill. Give stage j one edge to the sink for every k, with that cost and capacity 1. Since the costs rise with k, a cheapest flow always uses the first ones first, so the price is exact. Connect source to hands and hands to allowed stages. Push n units, one cheapest path at a time. If some unit finds no path, print -1.

## Writing The Solution

Read the input, call `cheapestCrew`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-bill-of-the-stage-crew-run]]

The time complexity is O(n² · m · n) in the worst case and the extra space is O(n · m).

Common mistake: placing hands one by one with the best price of the moment and never moving them again.

**A rising marginal cost becomes several parallel edges of capacity 1.**
