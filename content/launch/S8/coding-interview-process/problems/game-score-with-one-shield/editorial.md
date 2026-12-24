## Problem

**After each match, report the best streak ending there, with one optional shield.**

```text
Input         Output
5 2           4 2 5 10 9
4 -9 3 5 -1
```

Match 1 gives 4. At match 2 the shield saves 7 points, so the streak is 2. Match 3 adds 3 and match 4 adds 5, giving 10. Match 5 takes 1 away.

## Understand The Problem

- A streak must contain the match just played.
- The shield replaces a whole match by `-fee`; it can even make a good match worse, so use it only if it helps.
- Past output never changes.

> **Note:** Interviewers like to ask this as a follow-up: the data is a stream and you cannot keep all of it. Say which few numbers are enough and why.

## Coming Up With The Solution

### Example 1: a fee that is too high and then fine

Take scores 6, -3, -10 with fee 4. After the first match the panel shows 6. After the second, plain is 3 and the shield would give 6 - 4 = 2, so it shows 3. After the third, plain is -7, but shielding the -10 gives 3 - 4 = -1, while the older shielded sum is 2 - 10 = -8. It shows -1.

**Why this example?** The shield is worth using on one loss and not on the other.

### Brute force

For every match, try every start and keep the sum and the worst match. That is about 1.25 billion steps for 50000 matches.

### Optimal

Keep `plain`, the best streak with no shield, and `shielded`, the best with it. A new score extends `plain` or starts a new streak. `shielded` either adds the score to its old value, or puts the shield on this match after the old `plain` (or after nothing). Show the larger one. Only two numbers are stored.

## Writing The Solution

Read the input, call `bestStreaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:game-score-with-one-shield-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: building the new shielded value from the already updated `plain`, or using 32-bit sums.

**One optional power means one extra state.**
