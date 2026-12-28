## Problem

**Give every letter a word length so that the average is as small as possible, and compare it with two simple numbers.**

```text
Input     Output
2         1 2 3 3
4         1.750000000 1.702819531 1.812500000
8 4 3 1   1
1         1.000000000 0.000000000 1.000000000
5
```

The counts 8, 4, 3, 1 get lengths 1, 2, 3, 3. That is 28 signals for 16 letters, or 1.75 each. The floor is 1.70282.

## Understand The Problem

- Words hang on a tree with two branches at every fork, so a short word uses up much room.
- The floor is the entropy of the letters.
- Rounding up always gives possible lengths, and costs less than one signal over the floor when there are two letters or more.

> **Note:** Take $\log_2$ of $N / c$ with `np.log2`. A division of natural logarithms can give 3.0000000000000004 for a clean 3, and rounding up then says 4.

## Coming Up With The Solution

### Example 1: five letters

Counts 6, 3, 2, 2, 1. Tie 1 and 2 into 3. Now 6, 3, 3, 2: tie 2 and 3 into 5. Now 6, 5, 3: tie 3 and 5 into 8. Last, 6 and 8 into 14. The sums 3 + 5 + 8 + 14 = 30 are the total signals, about 2.14 a letter.

**Why this example?** Each tie puts one more signal in front of every letter in the bundle, so the sums add up to the total.

### Brute force

Try all lists of lengths that fit in a tree. The number of lists explodes: 30 letters are already hopeless.

### Optimal

In a best tree the two rarest letters can sit together at the deepest fork, because swapping a rarer letter down never adds signals. So tie them and solve the smaller problem. A heap gives the two smallest counts in $\log n$ time. Afterwards walk from the root down: a child is one deeper than its parent.

## Writing The Solution

Read the input, call `shortest_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sorting only once. A new bundle may be larger than some letters that still wait, so it must go back to its right place.

**Tie the two rarest, put the bundle back, repeat.**
