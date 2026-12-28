## Problem

**From the scores of all on/off settings, find four averages of each part's gain and say whether its sign changes.**

```text
Input   Output
1       4.000000 -3.000000 0.500000 0.500000 1
2       6.000000 -1.000000 2.500000 2.500000 1
00 60
10 64
01 66
11 63
```

Part 0 lifts 60 to 64 when it is alone, but drops 66 to 63 when part 1 is there. Alone is 4, last is -3, and both averages are 0.5.

## Understand The Problem

- A gain always compares two runs that differ in exactly one part.
- The rows are not sorted, so the digits must be read.
- A gain of 0 does not count for either sign.

> **Note:** The shares add up to the score of the full model minus the score of the empty one. The plain means usually do not.

## Coming Up With The Solution

### Example 1: three parts, one gain list

A part has gains 6 with nothing on, 0 with either single other part, and 3 with both. The mean is 9/4 = 2.25. In a random order the part comes first in a third of the cases, last in a third, and second in the rest. The share is 6/3 + 0 + 3/3 = 3.

**Why this example?** It shows that mean and share weigh the same gains in two ways.

### Brute force

Walk through all orders. With 14 parts that is 87 billion orders, which never ends.

### Optimal

Turn each setting into a binary index and store the scores there. For part `j`, the settings with bit `j` off and the same with the bit on give all gains at once. If `s` others are on, the share's weight is $s!(k-1-s)!/k!$. So the whole table costs only $k \cdot 2^k$ steps.

## Writing The Solution

Read the input, call `part_effects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k 2^k) and the extra space is O(2^k).

Common mistake: Taking the plain mean as the share. For one or two parts they agree, so a small check does not catch it.

**A part has no single effect; say in which company it was measured.**
