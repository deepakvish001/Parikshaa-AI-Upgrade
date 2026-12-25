## Problem

**Make the largest code of exactly `k` digits from two rolls while each roll keeps its order.**

```text
Input   Output
3       542
52
41
```

Only two splits are tried that can fill 3 digits: one digit from roll a gives 541, two give 542.

## Understand The Problem

- Each roll is a line of digits whose order cannot change.
- The two rolls can be mixed freely.
- All codes have `k` digits, so comparing them as text is the same as comparing numbers.

> **Note:** If both sides show the same next digit, the digits behind it decide which side to use.

## Coming Up With The Solution

### Example 1: a tie at the front

Take k = 3 with rolls `67` and `6`. Only one weave matters: both sides show 6. The rest of the first is `67`, which is larger than `6`, so take from the first. Then 7 against 6 gives 7, then 6. The code is 676, while taking the other 6 first gives 667.

**Why this example?** It shows that the next digit alone cannot decide a tie.

### Brute force

At every pair of positions choose to skip or take, and remember the best string for each pair and length. With 500 digits a roll there are about 250 million such states, too slow and too large.

### Optimal

Fix how many digits come from roll a. For one roll, the best pick of a given length keeps a stack: drop a smaller top while you can still afford to lose digits. Now weave the two picks: take the next digit from the side whose remaining text is larger. Try every possible split and keep the largest code.

## Writing The Solution

Read the input, call `bestCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-racks-batch-code-run]]

The time complexity is O(k · (n + m + k²)) and the extra space is O(n + m).

Common mistake: Weaving with `>=` on single digits. On a tie this can spend the weaker side first and lose.

**Split the count, pick greedily, merge by whole suffixes.**
