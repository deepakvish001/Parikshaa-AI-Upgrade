## Problem

**Count the trainable numbers of a GPT-like model, part by part, from its sizes and two switches.**

```text
Input               Output
2                   40 24 80 148 24 40 356
10 6 4 1 2 16 1 0   40 24 160 296 40 0 560
10 6 4 2 1 16 1 1
```

In case 1 the parts are 40, 24, 80, 148, 24 and 40, together 356. In case 2 the second layer adds to three parts and the tied output adds nothing.

## Understand The Problem

- A bias has one number per output column, so the first feed-forward matrix adds `hidden` and the second adds `d`.
- There are `2 · layers + 1` norms, not `2 · layers`.
- Heads split the width; they do not add any number.

> **Note:** Ties matter most in small models. With 50257 tokens and width 768, a separate output would add another 38.6 million numbers.

## Coming Up With The Solution

### Example 1: a model of width 2

vocab 5, ctx 3, d 2, one layer, hidden 3, no bias, not tied. Words 10, places 6, attention 4 · 4 = 16, feed-forward 6 + 6 = 12, three norms of 2 = 6, output 10. Total 60.

**Why this example?** Every part is small enough to draw, and the norm after the last layer is easy to see.

### Brute force

List every array of every layer with its shape and add up the sizes. That is correct for any model and good for checking a formula.

### Optimal

All layers are alike, so count one and multiply. A matrix `(a, b)` has `a · b` numbers, plus `b` with a bias. Use the switches as 0 or 1 inside the formulas, and set the output to 0 when it is tied. Python's whole numbers stay exact at any size.

## Writing The Solution

Read the input, call `count_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Taking `hidden` as 4 times `d` because many models do so. Models with gated layers use other widths.

**Shapes first; the count is only rows times columns.**
