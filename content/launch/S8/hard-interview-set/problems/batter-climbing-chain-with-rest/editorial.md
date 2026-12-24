## Problem

**Find the longest reel of rising scores with enough rest between picks.**

```text
Input                  Output
7 2 3                  3
10 12 11 13 15 20 16
```

The reel 10, 13, 16 uses matches 1, 4 and 7. Each rise is 3, which is allowed, and the matches are far enough apart. No reel of four matches exists.

## Understand The Problem

- Picks keep the order of the matches.
- `G` limits how close two picks may be, by match number.
- `D` limits how much the score may rise; it must rise by at least 1.

> **Note:** Equal scores never follow each other.

## Coming Up With The Solution

### Example 1: a season with a rest rule of two

Scores 4, 6, 5, 7 with G = 2 and D = 3. Match 1 gives 1. Match 2 may follow nothing, since match 1 is too close. Match 3 may follow match 1 (4 to 5), giving 2. Match 4 may follow match 2 (6 to 7), giving 2. The answer is 2.

**Why this example?** It shows that the closest match is often not allowed.

### Brute force

For each match check every earlier one. With 100000 matches that is about five billion checks.

### Optimal

Let `best[i]` be the longest reel ending at match `i`. It is one more than the largest `best[j]` with `j ≤ i - G` and `score[j]` from `score[i] - D` to `score[i] - 1`. Store `best` in a max segment tree indexed by score. Add match `i - G` to the tree just before you handle match `i`; then the tree holds exactly the matches that are far enough back. Each step is one update and one query.

## Writing The Solution

Read the input, call `longestClimb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:batter-climbing-chain-with-res-run]]

The time complexity is O(n log V), V is the largest score and the extra space is O(n + V).

Common mistake: adding a match to the tree as soon as it is computed, which breaks the rest rule.

**A rule about distance becomes a delay in when you insert.**
