## Problem

**Multiply by a huge table, and by its inverse, when only a few pairs of vectors are stored.**

```text
Input       Output
1           -3.000000000 -4.000000000 5.000000000
2 1 6       -1.000000000 -0.000000000 1.000000000
W 3 4       2.000000000 1.000000000 2.236067977
P 1 0 2 1   -0.600000000 0.200000000 0.632455532
W 2 1
B 1 0
P 0 1 1 0
W 1 0
```

The kept pair says that the move (1, 0) changes the slope by (2, 1). Both middle answers only read this line, once in each direction.

## Understand The Problem

- The scale and the pairs change only when a pair is kept.
- The oldest pair leaves completely, as if the table were built again without it.
- "What bend" undoes "which way" up to the sign, which is a good test for your code.

> **Note:** The table times the newest $y$ is always the newest $s$, whatever the older pairs say.

## Coming Up With The Solution

### Example 1: one pair

Take $s = (1, 0)$ and $y = (2, 1)$, so $s^\top y = 2$ and the scale is 2 / 5. For $g = (1, 0)$ the first pass takes 0.5 of $y$ off: (0, -0.5). Scaled it is (0, -0.2). In the second pass $y^\top v / 2$ = -0.1, so we add 0.5 + 0.1 = 0.6 of $s$: (0.6, -0.2). The way is (-0.6, 0.2).

**Why this example?** One pair shows both passes and the remembered number.

### Brute force

Build the table for each question. For 20000 coordinates it has 400 million entries, 3.2 GB, before any work is done.

### Optimal

In $V H V^\top g + s (s^\top g) / (s^\top y)$ the older table meets only the vector $V^\top g = g - a y$ with $a = s^\top g / s^\top y$. So peel the pairs off from newest to oldest, scale, and put them back in the other order. The inverse table changes by $+ y y^\top / (s^\top y)$ and $- a a^\top / (s^\top a)$ with $a = B s$. Each helper $a$ needs only the helpers of older pairs. That is $m^2 d$ work after a new pair and $m d$ for a question.

## Writing The Solution

Make one `Notebook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * d) a question, O(m^2 * d) after a new pair and the extra space is O(m * d).

Common mistake: Letting a rejected pair push an old one out. The notebook must not notice it at all.

**A table made of a few pairs can be used, and undone, without ever being written down.**
