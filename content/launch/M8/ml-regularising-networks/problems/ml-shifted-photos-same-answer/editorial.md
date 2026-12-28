## Problem

**Cut shifted and mirrored views from every photo and average the model's chances over them.**

```text
Input         Output
1             0 0 0 2 3 0
1 2 3 1 2 2   3 2 1 6 5 4
1 2 3 4 5 6   0.25899310 0.74100690
0 2 0 1 1 1
0 0 0 0 0 0
0 0 0 1 0 0
0 -2
```

The first view has a zero row on top and gives class 1 the chance 0.5. The second gives 0.982014, and the average is 0.741007.

## Understand The Problem

- A start of `pad, pad` is the photo itself; a smaller `top` moves the picture down.
- The flip comes last, on the window and not on the padded photo.
- Each photo has its own list of views.

> **Note:** In training one random view a photo is used. Averaging many views is for the time of prediction.

## Coming Up With The Solution

### Example 1: a short row

The photo is the single row 1 2 3, and the border has 1 column. The padded row is 0 1 2 3 0. With left 2 the window holds columns 2, 3 and 4: 2 3 0. With a flip the column numbers become 4, 3, 2 and the view is 0 3 2.

**Why this example?** Turning the padded row first would give 0 3 2 1 0 and then 2 1 0, a wrong view.

### Brute force

Four loops, over photos, views, rows and columns. With 60,000 view pixels and ten classes that is already 600,000 slow steps for each batch.

### Optimal

Row numbers are the start plus 0, 1, 2 and so on. Column numbers are the same, reversed for a flip. Broadcasting joins them, and one indexing step picks all views. One product scores all of them. Take off the largest score before `exp`, so nothing overflows, and average the chances.

## Writing The Solution

Read the input, call `photo_views`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · views · height · width · classes) and the extra space is O(n · views · height · width).

Common mistake: Averaging the scores and taking one softmax. One view with a huge score then drowns all the others.

**A shift or a flip is only a change of the numbers you index with.**
