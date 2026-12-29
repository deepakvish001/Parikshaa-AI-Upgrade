## Problem

**Describe one column with counts and shapes, and name the rows that look unlike the rest.**

```text
Input
1
{"cells": ["KVM/0118", "KVM/0119", null, "KVM/0120 ", "KVM-0121", 122, "KVM/0119"], "first_row": 5, "empty_words": ["na"], "rare": 20}

Output
{"different": 5, "empty": 1, "filled": 6, "look": [9, 10], "shapes": [["AAA/9999", 4, "KVM/0118"], ["999", 1, "122"], ["AAA-9999", 1, "KVM-0121"]], "spaced": 1}
```

Seven cells, one empty. Four values look like `AAA/9999`. One has a dash, and one lost its letters and came as a number. Those two are the rows to ask the clerk about.

## Understand The Problem

- Clean first, then count. The shape is made from the clean value.
- "Rare" is measured against the filled cells only.
- A number cell and a text cell can hold the same value.

> **Note:** A number in a register column often means that leading zeros were lost. Ask for the sheet with that column set to text.

## Coming Up With The Solution

### Example 1: a column of ten cells, half of them empty

Filled are `K1`, `K2`, `K3`, `K4` and `77`. With `rare` 25 the shape `99` has 1 of 5, that is 20 percent, so it is rare. Against all ten cells `A9` would be 40 percent and `99` 10 percent; with a larger limit the good shape would be blamed too.

**Why this example?** It shows why the empty cells must stay out of the percentage.

### Brute force

Keep the clean values in a list and walk through it again for each shape. That is fine for five shapes and slow for a free text column, where nearly every value has its own.

### Optimal

Go down the column once. Turn a cell into its value, skip the empty ones, build the shape character by character, and count it in a dict that also holds the first example. Then sort the shapes, and go over the kept values once more to list the rows of rare shapes.

## Writing The Solution

Read the input, call `profile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n cells, and sorting the shapes and the extra space is O(n).

Common mistake: Testing a cell with `if not cell`. The number 0 is false in Python, and a real entry becomes an empty one.

**Look at the shapes before you believe the sentence.**
