## Problem

**Choose a stage for every minute, losing a minute each time you walk, and get the most fun.**

```text
Input     Output
4         18
5 1 1 1
1 1 6 7
```

Music pays 5 at the start and comedy pays 6 and 7 at the end. The walk goes into minute 2, where both stages pay only 1.

## Understand The Problem

- Walking takes a full minute and earns nothing.
- The first stage is free to choose.
- You may walk as often as you like.

> **Note:** A walk is worth it only if what follows repays the lost minute.

## Coming Up With The Solution

### Example 1: a late big act

Take music `2 2 0` and comedy `0 0 9`. Staying at music gives 4. Walking in minute 1 or 2 reaches comedy in time: watch 2, walk, watch 9, for 11.

**Why this example?** It shows that the best moment to walk depends on acts that come later.

### Brute force

Try every list of positions. There are 2^n of them, far too many for 60000 minutes.

### Optimal

After each minute keep two totals: the best if you are at music, and the best if you are at comedy. To end a minute at music, either you were there and add `a[i]`, or you were at comedy and walked, adding nothing. Take the larger. The same holds for comedy with `b[i]`. Update both from the old pair, then answer with the larger. Both start at 0 because the first stage is free.

## Writing The Solution

Read the input, call `mostFun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-two-stages-walking-minute-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: updating music first and then using the new music value to compute comedy.

**When the future depends only on where you stand, keep one best value per place.**
