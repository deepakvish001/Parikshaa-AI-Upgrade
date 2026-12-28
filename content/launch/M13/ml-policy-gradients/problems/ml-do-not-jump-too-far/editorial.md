## Problem

**Train the bot several times on one log with a clipped loss, and take back the first epoch that ends too far from the old bot.**

```text
Input                   Output
1                       2 0.120114
2 1 2 2 2 1.0 0.2 0.5   0.500000 -0.500000
0 -0.693147 1.0 1.0
1 -0.693147 -1.0 1.0
0.0 0.0
```

After one epoch both ratios have left the range on the good side, so the second epoch has no slope at all and is kept with the same K.

## Understand The Problem

- The ratio compares the bot now with the stored log chance, not with the bot of the last epoch.
- A turn is held only when moving on would look like more profit.
- K is never negative, because r - 1 is at least log r.

> **Note:** The average of old minus new log chances is another way to guess the same distance. It can come out negative on a small log; the form used here cannot.

## Coming Up With The Solution

### Example 1: one good turn that starts too low

Take A = 2, c = 0.2 and the ratio 0.5. The two parts are 1.0 and 0.8 * 2 = 1.6. The smaller one is the first, so the slope is alive and pushes the ratio up, although 0.5 lies outside the range. With the ratio 1.5 the parts are 3.0 and 2.4: now the flat part wins and the turn is quiet.

**Why this example?** The same turn is outside the range twice, and only once is it held.

### Brute force

Work turn by turn with loops over features and moves. With 5,000 turns, 15 epochs and 48 weights that is several million slope updates in plain Python, against two matrix products a block.

### Optimal

For a block, get the log chances by taking away the largest score first, then the ratios. The slope for the scores is A * r * (one-hot - chances) for free turns and 0 for held ones. Divide by the block's true length and multiply by the features. After the epoch, compute K on the whole log. If it is over the limit, return the copy made before the epoch.

## Writing The Solution

Read the input, call `careful_training`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs * n * d * A) and the extra space is O(n + d * A).

Common mistake: Giving no slope to every ratio outside the range. A good move that became too rare would then never recover.

**The clip quiets a turn that has gained enough, and K guards the whole bot.**
