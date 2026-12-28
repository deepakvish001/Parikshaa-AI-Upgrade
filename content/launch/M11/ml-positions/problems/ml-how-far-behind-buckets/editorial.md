## Problem

**Turn each query and key distance into a box number, add that box's bias to the score, and take the softmax.**

```text
Input                  Output
1                      2 0 5 7
1 2 4 4 2 2            3 3 3 0
3 10                   0.119972 0.326117 0.537675 0.016236
0 3 4 10               0.096255 0.096255 0.096255 0.711235
0 1 -1 -2 0 0.5 0 -3
0 0 0 0
0 0 0 0
```

From seat 10 the keys on seats 0, 3 and 4 are 10, 7 and 6 behind, all in the last box, so they get equal weights. The key on seat 10 has bias 0 against -2 and wins.

## Understand The Problem

- The table `R` is shared by all heads; only the biases differ.
- Box `c` is never used, because distance 0 counts as behind.
- Seats may repeat and need no order.

> **Note:** The table `B` has the same size for a text of ten words or of a million, since the last box takes everything beyond.

## Coming Up With The Solution

### Example 1: edges by whole numbers

Take `e = 2`, `g = 3`, `c = 5`. The edges are 6 and 18. Distance 1 is box 1, distance 5 has passed no edge: box 2. Distance 6 has reached one: box 3. Distance 18 and also 900 have reached both: box 4.

**Why this example?** It has a near distance, a distance on an edge and one far past the last edge.

### Brute force

For every pair, multiply an edge until it passes the distance. It is exact, but runs one Python loop for each pair of words.

### Optimal

Compute the offsets for all pairs at once. Build the `c - e - 1` edges as integers and let `searchsorted` with `side="right"` count how many are at most `r`. Shift the boxes ahead by `c`, read `B[:, R]`, add, and take the softmax after removing each row's largest value.

## Writing The Solution

Read the input, call `boxed_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H·n·m + n·m·log c) and the extra space is O(H·n·m).

Common mistake: Taking `floor(log(r / e) / log(g))`. For 243 and 3 the quotient is 4.999..., so the distance falls into the box before.

**Compare whole numbers with whole numbers, and no edge can slip.**
