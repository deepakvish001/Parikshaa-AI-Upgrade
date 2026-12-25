## Problem

**For each field, count the mixes with at most k banned chemicals.**

```text
Input     Output
3 2 3 1   1 2
1 6 7
1 2
```

Field 1 allows chemical 0 only. Mix 1 fits. Mix 6 has chemicals 1 and 2, both banned, and mix 7 also has two banned. So only one mix is usable.

## Understand The Problem

- A number is a set of chemicals.
- Banned chemicals of a mix are the bits it has and the field set lacks.
- Equal mixes are counted separately.

> **Note:** A field does not care which banned chemicals a mix has, only how many, and that number is at most 2 for the mixes we count.

## Coming Up With The Solution

### Example 1: three chemicals and k = 1

Mixes are 3, 5 and 6 and the field allows chemical 0 only. Mix 3 has chemical 1 banned, one in all, so it counts. Mix 5 has chemical 2 banned, so it counts. Mix 6 has chemicals 1 and 2 banned, so it does not. The answer is 2.

**Why this example?** It has one mix just past the limit, which plain counting would treat like the others.

### Brute force

For every field look at all mixes. With 60000 of each that is 3.6 billion checks.

### Optimal

Keep `f[j][v]`, the number of mixes that agree with `v` on the bits done so far and have `j` banned chemicals among them. Take one bit, and a pair of sets that differ only there: `low` without it and `high` with it. For `high` the chemical is allowed, so it takes both groups with the same `j`. For `low` it is banned, so mixes without the chemical stay at `j`, and mixes with it come from `f[j - 1][high]`. Update `j` from `k` down so that old values are read. Add the `k + 1` tables for each field.

## Writing The Solution

Read the input, call `usableMixes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spray-mixes-with-few-banned-ch-run]]

The time complexity is O(n + 2^m · m · k + q · k) and the extra space is O(2^m · k).

Common mistake: counting plain subsets and then adding one extra chemical per round. A mix with two banned chemicals is reached in two orders and counted twice.

**A limit on the number of exceptions becomes one extra small dimension.**
