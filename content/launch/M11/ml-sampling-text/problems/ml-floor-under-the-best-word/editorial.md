## Problem

**Count the words above a floor tied to the best word, and find the lowest temperature that lets enough of them in.**

```text
Input                 Output
1                     2 0.621335
4 3                   4 1.864005
3.00 1.00 2.00 0.00   1 -1.000000
1.00 0.200 2
2.00 0.200 4
0.50 1.000 2
```

The distances to the best score 3 are 0, 1, 2 and 3. With floor 0.2 and temperature 1 a word may be 1.609 below, so 2 words survive; the second one gets in from temperature 1 / 1.609 = 0.621.

## Understand The Problem

- The floor moves with the best chance: a sure writer keeps few words, an unsure one keeps many.
- A floor of 1 lets in only words that share the best score.
- `0` means every temperature is fine; `-1` means none is.

> **Note:** A higher temperature makes the chances more even, so the number of survivors never falls when the temperature rises.

## Coming Up With The Solution

### Example 1: three words and a floor of 0.1

Scores 4, 3 and 1 at temperature 1 give chances 0.705, 0.260 and 0.035. The floor is 0.071, so two words survive. The third word is 3 below the best and `ln(10)` is 2.303, so it gets in from temperature 3 / 2.303 = 1.303.

**Why this example?** At 1.303 the third chance is one tenth of the best one, which is the floor itself.

### Brute force

Work out all chances for each setting and search the temperature by halving. With 50,000 words and 20,000 settings one count alone is a billion steps.

### Optimal

Divide the rule by the best chance. The sum cancels and `exp((s - best) / T) >= m` is left. The logarithm gives `best - s <= T * ln(1/m)`. Sort the distances once; a binary search counts those within reach. For the second answer take the distance of word number `need` and divide it by `ln(1/m)`. A distance of 0 gives 0; a floor of 1 with a larger distance gives -1.

## Writing The Solution

Read the input, call `floor_survivors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Comparing the chance with `m` itself. With many words every chance is small, and even the best one could be thrown out.

**When a rule compares two softmax chances, the sum is gone and only the difference of the scores is left.**
