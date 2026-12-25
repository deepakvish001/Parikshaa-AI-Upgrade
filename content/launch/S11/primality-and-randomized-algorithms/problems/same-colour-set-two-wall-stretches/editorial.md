## Problem

**For two stretches, decide whether they hold the same set of colours, and give its size.**

```text
Input           Output
7 3             2
4 9 4 9 9 4 2   -1
1 2 3 6         1
1 3 5 7
6 6 1 1
```

Tiles 1 to 2 read 4 9 and tiles 3 to 6 read 4 9 9 4: the set is 4, 9 in both, so 2. The stretch 5 to 7 reads 9 4 2 and 1 to 3 reads 4 9 4, so 2 is missing. Tiles 6 and 1 are both 4.

## Understand The Problem

- A colour counts once, however many tiles have it.
- The stretches may have different lengths.
- The answer is the size of the common set, or -1.

> **Note:** A plain XOR of tile colours is wrong twice: repeats cancel, and different sets can share it.

## Coming Up With The Solution

### Example 1: repeats that must be ignored

Give colour 1 the number 9, colour 2 the number 5. The stretch 1 1 2 must give 9 XOR 5, not 9 XOR 9 XOR 5. Sweeping right, when the second tile of colour 1 comes, the tree removes 9 from position 1 and puts it at position 2. Now the suffix from position 1 holds 9 and 5 once each.

**Why this example?** It shows why only the latest position of a colour may hold its number.

### Brute force

Build both sets for every question and compare them. With 28000 long stretches that is about 10^9 steps.

### Optimal

Give each colour a random 60-bit number. Two sets are equal when the XOR of their numbers and their sizes are equal; a false match is extremely unlikely. A colour is in stretch l to r exactly when its latest position up to r is at least l. So sweep r from left to right, keep the number and a count 1 at the latest position of each colour in Fenwick trees, and answer all stretches ending at r with a suffix query. Each question needs two stretches.

## Writing The Solution

Read the input, call `compareStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:same-colour-set-two-wall-stret-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: using the colour number as its own mark. 1 XOR 6 equals 2 XOR 5.

**A set hash needs random marks and each element exactly once.**
