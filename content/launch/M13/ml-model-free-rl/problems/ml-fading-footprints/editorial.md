## Problem

**Play all moves, letting each surprise change every spot by the strength of its footprints, and return the final scores.**

```text
Input       Output
1           2.000000 0.000000 1.500000 2.000000
4 3
0.5 1 0.5
2 1 0
0 2 3
3 4 -1
```

The last surprise of 4 reaches spot 3 fully, spot 0 at half and spot 2 at a quarter strength, one halving for each move in between.

## Understand The Problem

- The surprise uses the scores before this move changes them.
- A second visit adds 1 to what is left of the old print.
- Prints are wiped after the last move of a hunt has been learnt.

> **Note:** The order matters for speed only, not for the result: a score that nobody reads may be brought up to date later.

## Coming Up With The Solution

### Example 1: one spot that waits

Take $\alpha = 0.5$ and $g = 0.5$. Spot 7 is left in a move with surprise 2, then two moves elsewhere have surprises 4 and 8. Its share is 0.5 · (2 + 0.5 · 4 + 0.25 · 8) = 3. Nothing about spot 7 is needed until someone comes back, and then one sum gives it all.

**Why this example?** The same bracket serves every spot; one that was left later only starts further on in it.

### Brute force

Update all spots in each move. With 100,000 moves and 100,000 spots that is 10 billion steps, too many even for NumPy.

### Optimal

Keep `scale`, the fading since the start, and `total`, the sum of `d * scale`. A spot stores its print over `scale` and the total it has paid. What it misses is $\alpha$ times print times the growth of the total. Settle the two spots that are read, and all at the end of a hunt. When `scale` is small, settle everybody and start again from 1, dropping prints under `1e-17`. This happens rarely enough that the cost for each move stays small.

## Writing The Solution

Read the input, call `hunt_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + S) with a small constant factor, and the extra space is O(S).

Common mistake: Letting `scale` run on. After some thousand moves it is 0, and the division fails; long before that the sums have lost their digits.

**When everybody changes by the same rule, change nobody and write down the rule.**
