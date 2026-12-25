## Problem

**Count the different substrings that fit `k` times without sharing a letter.**

```text
Input    Output
2        4
ababab
```

In ababab the single letters fit 3 times, ab fits 3 times and ba 2 times. Every phrase of length 3 or more has no two places apart, so the answer is 4.

## Understand The Problem

- `k` is how many places are needed.
- Places of one phrase may touch but not overlap.
- The answer can be about 4.5 * 10^8, for k = 1.

> **Note:** A greedy choice from the left, always taking the next place that starts after the last one ends, gives the most places.

## Coming Up With The Solution

### Example 1: a repeated pair

Take xxyxx with k = 2. The letter x has four places and the pair xx has places at 1 and 4, which do not touch each other. The letter y has one place. The phrases that work are x and xx.

**Why this example?** The pair works although its two places are far apart.

### Brute force

List every substring and run the greedy count. There are about 4.5 * 10^8 places in all.

### Optimal

A suffix automaton has at most 2n states, and all substrings of one state end at the same positions; their lengths form a range. If a length works, every shorter one in the range works too. So binary search the longest good length of each state. Get the sorted end positions by merging children into parents, smaller set into larger. To test length L, start at the first end and jump k - 1 times to the first end at least L later. A length above n / k never works, so long ranges are cut, and a large k leaves only very short lengths.

## Writing The Solution

Read the input, call `countCalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drum-calls-heard-apart-times-run]]

The time complexity is O(n * sqrt(n) * log^2 n) in the worst case, far less on most strings and the extra space is O(n log n).

Common mistake: using the number of occurrences. It includes overlapping ones.

**Group substrings by end positions, then test one monotone length per group.**
