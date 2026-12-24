## Problem

**Find the fewest one-letter strokes that turn `a` into `b`.**

```text
Input    Output
halwa    1
haluwa
```

`halwa` and `haluwa` differ only by the letter `u`, so one added letter is enough.

## Understand The Problem

- The three strokes are change, add and remove.
- Each stroke costs 1; equal letters cost nothing.
- The answer is at most the longer length.

> **Note:** The row and the column of the empty word are not zero: they count the letters to add or remove.

## Coming Up With The Solution

### Example 1: a change and an addition

Take `poha` to `pua`. Keep `p`, change `o` to `u`, remove `h`, and keep `a`. That is 2 strokes, although the letters at equal places differ three times.

**Why this example?** It shows that removing a letter can bring later letters back into line.

### Brute force

When the first letters differ, try all three strokes on the rest. The tree of choices grows like 3 to the power of n, which is hopeless for 1000 letters.

### Optimal

The answer for two beginnings depends only on shorter beginnings. If the last letters are equal, nothing more is paid. Otherwise take 1 plus the best of change, remove and add. Fill the table row by row and keep just one previous row.

## Writing The Solution

Read the input, call `fewestFixes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:recipe-card-fewest-corrections-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: starting the first row and column with zeros.

**Name the state by two prefix lengths, and the three strokes become three neighbours.**
