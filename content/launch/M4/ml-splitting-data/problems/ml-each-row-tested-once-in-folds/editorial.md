## Problem

**Let each block of days be the test pile once and measure how far the average of the other days is from it.**

```text
Input                           Output
1                               26.666667 20.000000
5 2                             23.333333
10.00 20.00 60.00 40.00 60.00
```

The first block has three days because 5 mod 2 is 1. Its guess, 50, comes only from the days 40 and 60.

## Understand The Problem

- The blocks follow the given order; the first `n mod k` of them have one day more.
- The guess of a round never uses a day of its own block.
- The final score is the average of the errors, not of all the days.

> **Note:** A clever model must beat this simple rule. If it does not, it has learnt nothing useful from the other columns.

## Coming Up With The Solution

### Example 1: three rounds over four days

Sales 6, 10, 20, 12 with `k` 3: the blocks are 6, 10, then 20, then 12. Round 1 guesses 16 and is off by 10 and 6: 8. Round 2 guesses 28 / 3, about 9.33, and is off by 10.67. Round 3 guesses 12 and is right: 0. The score is about 6.22.

**Why this example?** The blocks have different lengths, so counting days instead of rounds would give another score.

### Brute force

In each round walk over all days to add up those outside the block. With 50,000 days and 50 blocks that is 2.5 million steps in plain Python for the sums alone.

### Optimal

The train sum of a round is the sum of all sales minus the sum of the block, and the train size is `n - size`. So one loop over the blocks is enough, and each round only touches its own slice.

## Writing The Solution

Read the input, call `fold_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using the average of all days as the guess. Then each tested day has helped to make its own guess, and the error looks smaller than it really is.

**Each row is tested exactly once, always by a guess that has not seen it.**
