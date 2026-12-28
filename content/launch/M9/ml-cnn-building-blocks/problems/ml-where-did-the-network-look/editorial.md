## Problem

**Draw two heat maps for a class, one from its weights and one from the gradient of its log chance, and measure how much they overlap.**

```text
Input           Output
1               0.76190476
2 1 2 2 0 1 4   0.75000000 0.81250000 0.93750000 1.00000000
1 3             0.33333333 0.50000000 0.83333333 1.00000000
4 2
2 1
1 1
0 0
```

Channel 2 has weight 1 in both classes, so it lifts map 1 but has no part in map 2.

## Understand The Problem

- Every cell of a channel has the same gradient, because the channel is averaged first.
- Map 1 asks what raises the score of c. Map 2 asks what raises c above the others.
- After scaling, a common positive factor of all channel weights does not matter.

> **Note:** If the gradient of the plain score were used, a_k would be W[c, k] / (h · w), and the two maps would always agree.

## Coming Up With The Solution

### Example 1: three classes

One channel weights 4 for class c and 1 and 3 for two others with equal chances among themselves. The differences are 3 and 1, so the channel's weight is 2 up to the common factor. If a second channel has weights 5, 5 and 5, its weight is 0 and it disappears.

**Why this example?** It shows both effects: a rival makes a channel weaker, and a channel liked by all falls out.

### Brute force

Follow the formula with decimals. If the scores are 900 apart, 1 − p_c is near 10 to the power −391, so hundreds of digits are needed.

### Optimal

The derivative of ln p_c with respect to s_m is −p_m, and for s_c it is 1 − p_c. As 1 − p_c is the sum of the other chances, a_k is the sum of p_m · (W[c, k] − W[m, k]) over the others, divided by h · w. All p_m of the others share one tiny factor, and step 3 removes it. So take a softmax over the others alone, form the maps, cut, enlarge and scale.

## Writing The Solution

Read the input, call `where_it_looked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K h w + M K + height · width) and the extra space is O(K h w + M K + height · width).

Common mistake: Computing W[c] − p · W directly. For a sure network both parts are equal in the computer, and map 2 is empty or pure noise.

**Ask what speaks for a class against the others, and compute that difference before rounding can eat it.**
