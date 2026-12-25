## Problem

**Cut a row of cards into the most bundles so that sorting each bundle sorts the whole row.**

```text
Input         Output
6             4
2 1 2 4 3 5
```

In `2 1 2 4 3 5` the cuts after the second, third and fifth card are allowed, so there are 4 bundles.

## Understand The Problem

- A bundle is a group of neighbouring cards.
- Cards never move to another bundle.
- Equal values may be in different bundles.

> **Note:** Each allowed cut can be judged on its own, and all allowed cuts can be used together.

## Coming Up With The Solution

### Example 1: five cards with one repeat

Take `3 3 2 5 4`. After the first card the left maximum is 3 and the right minimum is 2, so no cut. After the third card the maximum is 3 and the minimum of `5 4` is 4, so cut. After the fifth card is the end. The answer is 2.

**Why this example?** It shows that a small card further right can block a cut.

### Brute force

Try every set of cuts, sort each bundle and compare. There are 2 to the power n minus 1 sets, which is impossible for 100000 cards.

### Optimal

After a cut, the left bundles must hold the smallest cards. That is true exactly when the largest card on the left is not larger than the smallest card on the right. Compute the smallest card of every suffix from the back, then walk forward keeping the largest card. Count each place that passes, and the end. This takes O(n).

## Writing The Solution

Read the input, call `mostBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cricket-cards-most-bun-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using a strict comparison, so equal run counts are never split.

**Prefix maximum against suffix minimum decides every cut.**
