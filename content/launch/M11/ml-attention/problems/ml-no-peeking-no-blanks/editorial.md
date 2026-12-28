## Problem

**Let every real word mix the values of itself and earlier real words only, for a whole batch at once.**

```text
Input     Output
1         10.000000
2 3 1 1   17.310586
3 2       20.000000
1         0.000000
1         40.000000
0         75.231883
50
1
2
1
2
5
80
0
1
10
20
30
999
40
80
```

In text 1 place 2 has the scores 1 and 2, so its mix is 10 · 0.268941 + 20 · 0.731059 = 17.310586. In text 2 the blank row is 0 and place 2 returns its own value 40.

## Understand The Problem

- With blanks in front, the causal rule alone does not hide them: they are earlier places.
- A blank row has no allowed place, so a plain softmax would divide 0 by 0.
- The first real word always hears only itself.

> **Note:** Texts are filled up in front when a model writes on from them: then the last place of every text is its newest word, and the next word is read from the same place in all of them.

## Coming Up With The Solution

### Example 1: one blank, two words

`T` = 3, one blank, `d` = 1. Place 3 has the query 1 and the keys are 8, 0 and 1. The blank's score 8 is struck out, which leaves 0 and 1: weights 0.27 and 0.73. With values 10 and 20 the output is 17.31. With the blank it would hear almost nothing else.

**Why this example?** One blank with a large number is enough to spoil a whole row.

### Brute force

Three loops over text, listener and speaker. With 4 texts of 980 places that is about 3,800,000 pairs, too slow in plain Python.

### Optimal

Make the row of real places from the lengths, and the lower triangle from the place numbers. With added axes both join into one table `(B, T, T)`. Forbidden scores become minus infinity, whose exp is 0. For blank rows use 0 as the largest score and 1 as the sum, so they come out as 0.

## Writing The Solution

Read the input, call `careful_batch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B * T^2 * (d + m)) and the extra space is O(B * T^2).

Common mistake: Setting weights to 0 after the softmax. The others keep the size they had when they shared with forbidden places, and add to less than 1.

**Mask the scores, not the weights, and mask before anything else looks at them.**
