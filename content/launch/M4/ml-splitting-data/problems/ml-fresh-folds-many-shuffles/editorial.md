## Problem

**Score the booth-average rule once for each shuffle, then give the average of the scores and their spread.**

```text
Input         Output
2             7.615773 13.546217
4 2 2         10.580995 4.193457
1 1 2 2       3.570714
10 14 30 20   3.570714 0.000000
0 1 2 3
0 2 1 3
3 3 1
5 5 8
6 9 12
2 0 1
```

With piles {0, 2} and {1, 3} the squared misses add up to 232. A quarter is 58, and its root is 7.615773.

## Understand The Problem

- `orders[r][p]` is a row, `p` is its place, and only the place decides the pile.
- The score joins all `n` rows of a shuffle before the root is taken.
- The spread divides by `R - 1`, because the average was made from the same scores.

> **Note:** More shuffles make the average steadier. They bring no new rows, so they do not make a small list large.

## Coming Up With The Solution

### Example 1: three rows and two piles

Rows 0, 1, 2 are all of booth 1 with 4, 6, 14, and the shuffle is 2 0 1 with `k` 2. Rows 2 and 1 go to pile 0, row 0 to pile 1. Row 0 is guessed by (14 + 6) / 2 = 10 and misses by 6. Rows 1 and 2 are guessed by 4 and miss by 2 and 10. The score is the root of (36 + 4 + 100) / 3, about 6.83.

**Why this example?** The place and the row number differ here, so a mix-up of the two would show.

### Brute force

For every row look at all rows of the other piles. With 4000 rows and 40 shuffles that is 640 million looks.

### Optimal

Write the pile of each row with `pile[order] = places mod k`. Give each pair of booth and pile one cell number and add up sums and counts per cell in one go. The train part of a booth is the booth total minus the cell of the row's own pile. Where nothing is left, use the total of all rows minus the own pile. Then the score is one line of array work.

## Writing The Solution

Read the input, call `score_shuffles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R * (n + booths * k)) and the extra space is O(n + booths * k).

Common mistake: Using a line of `orders` as if it were the list of places. It works only for shuffles that are their own reverse.

**One score is one draw; the spread tells how much to believe it.**
