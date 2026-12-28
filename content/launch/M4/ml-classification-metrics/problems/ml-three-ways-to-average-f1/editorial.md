## Problem

**Score each disease by F1 and join the scores in three ways.**

```text
Input         Output
1             0.655556 0.666667 0.677778
6 4
0 0 0 1 1 2
0 0 1 1 2 2
```

Four of six leaves are right, so micro is 0.666667. The most common disease has the best F1, 0.8, so weighted ends above macro.

## Understand The Problem

- A disease absent from both arrays is left out of the macro mean.
- A disease in only one array stays in, with 0.
- The weights are true counts, not guessed counts.

> **Note:** Each leaf has one true and one guessed label, so the two sums in micro are both $n$. Micro F1 is then just the share of right guesses.

## Coming Up With The Solution

### Example 1: a field with one rare disease

Truth has 9 leaves of disease 0 and 1 of disease 1; the app always says 0. Disease 0: 18 / 19 = 0.947368. Disease 1: 0. Macro is 0.473684, micro 0.9, weighted 0.852632.

**Why this example?** Two of the three numbers look fine although one disease is never found. Only macro raises a hand.

### Brute force

For each disease, go over all leaves again. With 2,000 diseases and 100,000 leaves that is 200 million steps, too slow in Python.

### Optimal

One pass can serve all diseases. Count the labels in `truth`, the labels in `guess`, and the labels of the leaves where both agree. These three arrays of length `k` hold all we need. Divide with a safe denominator, so an absent disease gives no 0 / 0, and use a mask to keep it out of the macro mean. For weighted its true count is 0, so it drops out by itself.

## Writing The Solution

Read the input, call `three_f1_averages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: Taking the macro mean only over diseases found in the truth. A name the app invents would then cost nothing there.

**Ask who gets a vote before you trust an average.**
