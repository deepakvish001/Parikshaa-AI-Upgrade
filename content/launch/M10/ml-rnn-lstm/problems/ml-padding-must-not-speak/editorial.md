## Problem

**Run a recurrent cell over a batch with blanks so that blanks change neither the last state nor the mean.**

```text
Input     Output
2         0.363399 0.562497
2 3 1 1   0.000000 0.000000
1 0 1     0.761594 0.000000 0.761594 0.000000
0 0 0
1 99 0
7 7 7
1
0.5
0
1 2 1 2
0 1
50 0.5
2 -2
0 1
1 0
0 1
```

The first line of case 1 has two real words, so its mean is (0.761594 + 0.363399) / 2; the 99 between them leaves no trace.

## Understand The Problem

- The mask is one number for a place; it needs shape `(N, 1)` to act on a whole row of the state.
- The last state is the state after the last real word, wherever the blanks stand.
- An empty line keeps its starting zeros.

> **Note:** Setting the blank's input to zero is not enough. The state would still be multiplied by `U`, moved by `b` and squeezed again.

## Coming Up With The Solution

### Example 1: a line with a gap

Take W = 1, U = 1, b = 0 and the places 0.5, blank, 0.5. The first word gives tanh(0.5) = 0.462. The blank keeps 0.462. The last word gives tanh(0.962) = 0.745. The mean is (0.462 + 0.745) / 2 = 0.604.

**Why this example?** The gap in the middle shows that keeping the state and wiping it give different answers later.

### Brute force

Walk each line alone and skip its blanks. It is right, but with 500 lines, 60 places and 96 state numbers plain Python needs far too long.

### Optimal

Loop over places only. For all lines together find the new state, then pick new or old row by row with the mask. The same choice, with 0 instead of the old state, feeds the running sum. At the end divide each row by its number of real places, using at least 1 so that an empty line gives 0.

## Writing The Solution

Read the input, call `hush_padding`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N T H (D + H)) and the extra space is O(N T H).

Common mistake: Dividing by the width T. Short lines then get a mean that is too small, and the model learns the length of the line and not its words.

**Compute for everybody, then let the mask decide who moves.**
