## Problem

**Repair the step from scores to chances so that a clip's answer depends on its own scores only.**

```text
Input     Output
1         0.50000000 0.50000000 -1
2 2 0.6   0.95257413 0.04742587 0
0 0
3 0
```

Clip 1 has two equal scores, so 0.5 and 0.5; clip 2 leads by 3, which gives 0.95257413. Both rows add up to 1.

## Understand The Problem

- A row is a clip and a column is a language.
- The chances of one row must add up to 1.
- The call is -1 when even the best chance is below `bar`.

> **Note:** The shape of the output is right either way, so nothing crashes. A symmetric table even gives the right numbers, which is a bad choice for a test.

## Coming Up With The Solution

### Example 1: two clips, two languages

Scores 1, 0 and 1, 0. Along the rows both clips get 0.73 and 0.27. Along the columns both languages see equal scores, so all four numbers are 0.5 and the information is gone.

**Why this example?** The two clips agree, yet the wrong direction hides what both of them say.

### Brute force

Take each clip alone in a loop, exponentiate and divide by its own sum. It is right and cannot mix clips.

### Optimal

Use `axis=1, keepdims=True` for the maximum and for the sum. The kept axis gives shape `(n, 1)`, so each row is shifted and divided by its own number.

## Writing The Solution

Read the input, call `name_language`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n c) and the extra space is O(n c).

Common mistake: Turning only the sum. The maximum per column takes a different number off each language, and that changes the chances inside a clip.

**After every softmax, check which side of the table adds up to 1.**
