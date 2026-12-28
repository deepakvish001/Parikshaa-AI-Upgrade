## Problem

**Find the loss of whole lines of tags in a padded batch and its gradient for word scores and step scores.**

```text
Input        Output
1            0.478939
2 2 2        0.058293 0.058293
2 1          -0.174878 0.058293
0.00 0.00    0.116585 -0.116585
1.00 0.00    -0.116585 0.116585
1 0          -0.166667 0.166667
0 -1         0.000000 0.000000
0.00 0.00
0.00 0.00
0.00 0.00
9.00 -9.00
```

The true step 1 to 0 has chance e / 5.718282 = 0.475367 in row 0. Expected minus true is -0.524633, and over 3 words it is -0.174878.

## Understand The Problem

- The cost belongs to a whole line, not to single words.
- Dividing by real words makes long and short batches comparable.
- Padding gets a gradient of exactly 0.

> **Note:** In each row of `emit` the gradient adds up to 0, because one tag is always expected and one is always true.

## Coming Up With The Solution

### Example 1: two words, two tags

Let all scores be 0 and the true tags be 0, 0. Each of the 4 taggings has chance 1/4. The step 0 to 0 is expected 0.25 times and used once: -0.75. The other three steps get 0.25. Over 2 words that is -0.375 and 0.125.

**Why this example?** The true step is pulled up and all others are pushed down.

### Brute force

List all taggings of a row. With 10 tags and 50 words that can never finish.

### Optimal

Go from the left and from the right with log sums, all rows at once. A row that has ended keeps its left sum, and its right sum starts at 0 on its last word. Left plus right gives tag chances; left, step, word and right give pair chances. Subtract the true counts and divide by the number of real words.

## Writing The Solution

Read the input, call `loss_and_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B · T · K^2) and the extra space is O(B · T · K).

Common mistake: Letting the tag -1 index an array. NumPy reads it as the last tag and raises no error.

**The push is what the model expects minus what really happened.**
