## Problem

**Add the largest number of close pairs over all groups of tokens.**

```text
Input     Output
4 2       6
4 9 1 3
```

Every group with a pair has token 3 and at least one of 1 and 4, and no group can hold two pairs.

## Understand The Problem

- Tokens are different people even when the numbers are equal.
- A pair needs a difference of at most `gap`.
- There are `2^n` groups, so the sum is printed modulo `1000000007`.

> **Note:** Inside one sorted group, pairing neighbours from the left gives the most pairs.

## Coming Up With The Solution

### Example 1: a waiting token that expires

Take numbers 1, 5, 6 and `gap = 1`. After token 1, half of the groups have it waiting. Before token 5 it is too far, so those groups join the ones with nobody waiting. Token 5 then waits in some groups, and token 6 can pair with it. Groups with both 5 and 6 are 2, so the sum is 2.

**Why this example?** It shows that an old waiting token changes nothing and can be forgotten.

### Brute force

List all groups and pair each one. With 100000 tokens there are far too many groups.

### Optimal

In a sorted group, keep one waiting token. A new token pairs with it if close, else replaces it. Over all groups, keep the number of groups and their pair total for two states: nobody waiting, and somebody close waiting. Skipping a token changes nothing. Taking it moves free groups to waiting, and waiting groups to free with one more pair each. Remember what each token added to the waiting state, and move it back once that token falls more than `gap` behind.

## Writing The Solution

Read the input, call `totalPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-pairs-summed-over-every-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting every close pair of neighbours. Three close tokens make one pair, not two.

**If many states behave the same, keep only their sum and remove them when they expire.**
