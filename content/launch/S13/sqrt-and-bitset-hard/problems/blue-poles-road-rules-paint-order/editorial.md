## Problem

**Count the possible numbers of blue poles and find the one closest to `h`.**

```text
Input   Output
8 5 7   4 6
1 2 1
2 3 1
4 5 0
5 6 0
7 8 1
```

The three groups give 1 or 2, 0 or 3, and always 1. So the totals are 2, 3, 5 and 6, and 6 is the closest to 7.

## Understand The Problem

- A connected group has two paintings at most: one, and its mirror.
- Rules clash when a road wants a colour that its end cannot have.
- `h` may be impossible itself. We look on both sides of it.

> **Note:** A crossing without roads is a group too. It gives 0 or 1.

## Coming Up With The Solution

### Example 1: two equal groups

Take 4 crossings with roads 1-2 and 3-4, both with rule 0. Each group gives 0 or 2 blue poles, so its difference is 2. We have two copies of 2. We shift by 2 twice: {0}, then {0, 2}, then {0, 2, 4}. Three numbers are possible.

**Why this example?** With two equal differences the middle total 2 needs just one of them. So the two copies must not be glued into a single 4.

### Brute force

Keep the set of totals and extend it by each group. With 30000 groups and 60000 totals this is about a billion steps or more.

### Optimal

A group with sides `x` and `y` always gives `min(x, y)`, plus 0 or `|x - y|`. These differences add up to at most `n`, so there are at most about 350 different ones. If a difference `d` appears more than twice, move pairs of copies to `2d` and keep one or two. The same totals stay reachable. Now fewer than a thousand shifts remain. Each one is `reach |= reach << d` on `n` bits, which costs `n / 64` word steps.

## Writing The Solution

Read the input, call `bluePoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blue-poles-road-rules-paint-or-run]]

The time complexity is O(n + m + n · sqrt(n) / 64) and the extra space is O(n + m).

Common mistake: moving all the pairs to `2d`. With two copies nothing of size `d` is left.

**When sizes add up to n, few of them are different, and a bitset does the rest.**
