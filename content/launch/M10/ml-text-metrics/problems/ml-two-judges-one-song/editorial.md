## Problem

**Say how often two judges agree, how often they would agree by luck, and how much agreement is left beyond luck.**

```text
Input       Output
2           0.600000 0.440000 0.285714
5 3         1.000000 1.000000 1.000000
0 0 1 0 2
0 1 1 0 0
3 4
2 2 2
2 2 2
```

In case 1 the judges agree on 0.6 of the lines, but their habits alone would give 0.44. Of the 0.56 that luck leaves open they reach 0.16, which is 0.285714.

## Understand The Problem

- Place `c` of both count arrays must mean the same mood, so both have length `k`.
- A mood that one judge never used adds 0 to the luck part.
- The last number can be negative.

> **Note:** This measure is used before a model is trained: if two people do not agree on the labels, a model cannot learn them well.

## Coming Up With The Solution

### Example 1: ten lullabies

Both judges say calm for 9 of 10 songs and sad for 1, but for different songs. They agree on 8 songs: 0.8. Luck gives 0.81 + 0.01 = 0.82. Beyond luck: -0.02 / 0.18, about -0.111.

**Why this example?** An agreement of 0.8 looks good, and yet it is a little worse than luck.

### Brute force

Pair every line of one judge with every line of the other and count equal pairs. That is right but takes n squared steps, 10 billion for 100,000 lines.

### Optimal

The equal pairs with mood c number a_c times b_c. So count the moods of each judge once and take the dot product of the two count arrays. Compare it with n squared as whole numbers to find the case where luck is 1.

## Writing The Solution

Read the input, call `agreement`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(k).

Common mistake: Letting each count array end at that judge's own largest mood. The lengths then differ and the product fails or mixes moods.

**Agreement means something only after the part that luck would give is taken away.**
