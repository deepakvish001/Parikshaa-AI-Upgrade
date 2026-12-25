## Problem

**Find the group of actors with the most chemistry for each rupee of fee, and take the largest one if there are several.**

```text
Input     Output
4 4       2 1
2 2 2 5   3
1 2 4     1 2 3
2 3 4
1 3 4
3 4 3
```

Actors 1, 2 and 3 give 12 points for 6 rupees. Actor 4 brings only 3 more points for 5 more rupees, so the value would fall.

## Understand The Problem

- A pair counts only when both actors are in the group.
- The value is a ratio, so a bigger group is not always better.
- When several groups have the best value, their union has it too, so the largest one is unique.

> **Note:** Fractions must be compared exactly, so keep p and q as whole numbers.

## Coming Up With The Solution

### Example 1: two equal groups

Take 4 actors with fee 1 each and pairs 1-2 and 3-4 of 5 points. Each pair has value 5/2. All four have 10/4, the same, so the answer is all four.

**Why this example?** A method that stops at one of the pairs prints a group that is too small.

### Brute force

Try all 2^n groups and compare fractions. With 100 actors there are about 10^30.

### Optimal

Fix a value `p/q`. Some group beats it exactly when `q·chemistry - p·fees` can be positive. Twice this is a sum over chosen actors of `q·(their total chemistry) - 2p·fee`, minus `q` times the chemistry of pairs that are cut. So join a source to actors with a positive score, actors with a negative score to a sink, and each pair both ways with `q·w`. The minimum cut gives the best group. While its gain is positive, set `p/q` to its value and repeat; only a few rounds are needed. When the gain is zero, the actors that cannot reach the sink in the leftover graph form the largest best group.

## Writing The Solution

Read the input, call `bestGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-value-group-of-actors-run]]

The time complexity is a few maximum flows on n + 2 nodes and the extra space is O(n + m).

Common mistake: removing the weakest actor again and again. This greedy can miss the best group.

**To maximise a ratio, keep asking a cut whether you can do better.**
