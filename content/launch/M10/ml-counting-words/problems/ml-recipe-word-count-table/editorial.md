## Problem

**Count how often each word of the list stands in each recipe, with repeats added up.**

```text
Input         Output
1             1 0 3
6 2 3         1 1 0
0 0 0 1 1 0
2 0 2 1 0 2
```

Recipe 0 holds word 2 three times, so its last cell is 3. The code in the editor would leave a 1 there.

## Understand The Problem

- `recipe[i]` and `word[i]` belong together: they name one cell.
- `-1` is a word outside the list and is dropped.
- The shape is fixed by `n_recipes` and `n_words`, even when the last rows or columns stay empty.

> **Note:** This table is called a bag of words. It forgets the order of the words and keeps only how many there are.

## Coming Up With The Solution

### Example 1: two lines of chai

Take 2 recipes and a list of 3 words. The pairs are (0, 1), (0, 1), (1, 2), (1, 0). The cell numbers `d * 3 + w` are 1, 1, 5, 3. Counting the numbers 0 to 5 gives 0 2 0 1 0 1. Folded into rows of 3 this is 0 2 0 and 1 0 1.

**Why this example?** Cell 1 comes twice, which is exactly the case the broken code loses.

### Brute force

Walk over the words and add 1 each time. That is right, but it is a slow Python step for every one of 100000 words.

### Optimal

The fault is the line that adds 1 to many cells at once. It reads the old values, adds 1, and writes back. A cell that is named five times gets the same new value five times. So turn each pair into one cell number, count the numbers with one call, ask for a count of all `n_recipes * n_words` cells, and reshape. `np.add.at` also repairs it.

## Writing The Solution

Read the input, call `count_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + n_recipes · n_words) and the extra space is O(m + n_recipes · n_words).

Common mistake: Keeping `-1` in. In NumPy it means the last column, so no error is raised and the last word gets counts it never had.

**Repeated cells need counting, not one shared update.**
