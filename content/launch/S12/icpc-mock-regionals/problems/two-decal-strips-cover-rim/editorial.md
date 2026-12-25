## Problem

**Count ordered pairs of different strips whose joined word is a cyclic shift of the ring.**

```text
Input   Output
abc     4
4
ab
c
c
a
```

In `abc`, the strips `ab` and `c` give `abc`, and there are two copies of `c`, so 2 pairs. In the other order they give `cab`, 2 more pairs, so the answer is 4.

## Understand The Problem

- `ring` is read around a circle, so any starting letter is allowed.
- The order of the two strips matters.
- Equal words on different strips are counted separately.

> **Note:** A ring like `ababab` looks the same after turning by 2, so only 2 turns give different joined words.

## Coming Up With The Solution

### Example 1: a ring that repeats

Take ring `xyxy` and strips `x`, `yxy`. Its smallest period is 2, so only the shifts `xyxy` and `yxyx` are different. The first is `x` + `yxy`. The second is `yxy` + `x`. So the answer is 2, although there are four turns.

**Why this example?** Looping over all four turns would give 4.

### Brute force

Join every pair and search it in the ring written twice. With 100000 strips that is about 10 billion joins.

### Optimal

Every working pair equals exactly one of the shifts below the smallest period, found with the prefix function. For each shift, try each length `l` for which both `l` and `L - l` occur among the strips. Each such length needs real letters, so there are at most `2S / L` of them, and the total work is about `2S`. Count strips by hash, multiply the counts of the two pieces, and when both pieces are the same word, remove the pairs of a strip with itself.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-decal-strips-cover-rim-run]]

The time complexity is O(L + S) and the extra space is O(L + S).

Common mistake: trying all `L` turns on a repeating ring.

**Count each distinct joined word once, and let the total length of the input bound your loops.**
