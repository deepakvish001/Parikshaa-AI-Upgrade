## Problem

**Pick boxes one by one while each pick lowers the scores of the boxes it overlaps.**

```text
Input                 Output
2                     3
3 cut 0.3 0.1 3       0 0.900000
0 0 10 10 0.9000      2 0.500000
0 0 10 5 0.8000       1 0.400000
20 20 30 30 0.5000    2
2 smooth 0.5 0.05 2   1 0.600000
0 0 4 4 0.5000        0 0.067668
0 0 4 4 0.6000
```

Box 1 starts at 0.8 but loses half of it to box 0. With 0.4 it now stands behind the lonely box 2 with 0.5.

## Understand The Problem

- The noted score is the lowered one, not the first one.
- With the cut rule an overlap equal to `value` changes nothing.
- A picked box is out of the game and is never lowered again.

> **Note:** The old rule is the hardest form of this one: there the factor of a neighbour is simply 0.

## Coming Up With The Solution

### Example 1: a box between two others

Boxes P and Q do not touch, R overlaps each by one third. Scores 0.9, 0.8 and 0.7, cut rule with value 0.1. P is picked and R becomes 0.4667. Q is picked and R becomes 0.3111. R is picked last with 0.3111.

**Why this example?** It shows that the lowering adds up over the rounds.

### Brute force

Look through a list of the boxes left for each pick and lower them one by one. With 3000 boxes this is about 9 million overlaps in a plain loop.

### Optimal

The rounds depend on each other, so they stay a loop. Inside a round nothing does: the overlaps of the picked box with all others are one array operation, and so is the multiplication. Set the picked score to -1, which stays below any floor.

## Writing The Solution

Read the input, call `fade_and_pick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * keep) and the extra space is O(n).

Common mistake: Sorting once and walking down that list. It is right for the old rule, where scores never change, and wrong here.

**When a choice changes the scores, look at the scores again before the next choice.**
