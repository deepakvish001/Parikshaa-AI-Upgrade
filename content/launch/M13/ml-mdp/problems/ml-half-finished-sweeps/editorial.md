## Problem

**Carry out a list of unfinished improvement jobs on one score table, each with its own exact order of updates.**

```text
Input        Output
1            3.000000 6.000000
2 2 0.50 3   4.000000 7.000000
100 0        4.500000 7.000000
0 100
0 100
0 100
2 1
4 3
0 0
hold 2
walk 1
urgent 1
```

Held moves give 3 and 6, the walk makes 4 and 7, and the single urgent step lifts situation 0 to 4.5.

## Understand The Problem

- `hold` chooses once and then only repeats a cheap product.
- `walk` lets a later situation use what an earlier one has just learned.
- `urgent` measures the distance in both directions and again after every step.

> **Note:** Left alone for ever, all three lead to the same true scores. They differ in what a short break buys.

## Coming Up With The Solution

### Example 1: a prize at the end

Three situations in a row, gamma 0.9. Situation 2 pays 10 and ends in itself, the others pay 0 and lead one to the right. From zeros, one walk visits 0, 1, 2 and only situation 2 changes, to 10. Three urgent steps go otherwise: situation 2 becomes 10. Now situation 1 and situation 2 are both 9 away. The lower number wins, so situation 1 becomes 9, and then situation 2 becomes 19.

**Why this example?** It shows the tie rule and that a new score makes its neighbours urgent.

### Brute force

Work out every Q again at each step. With 250 situations and 3 moves that is 187,500 products a step, over four billion for 25,000 urgent steps.

### Optimal

In `hold`, index the chosen rows of `P` once. In `walk`, each situation uses only `P[s]`. In `urgent`, one score changes by d, and only that score's column of `P` matters: add gamma times d times this column to Q. A step now costs S times A.

## Writing The Solution

Read the input, call `run_plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * S^2) for hold and walk, O(S^2 A + k * S A) for urgent and the extra space is O(S^2 A).

Common mistake: Making the urgent list once and working through it. The first change can already make another situation the most urgent.

**What a sweep means depends on which scores each step is allowed to see.**
