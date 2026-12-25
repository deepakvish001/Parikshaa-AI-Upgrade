## Problem

**Find the largest worth of a set of samples one robot can take, minus `c` for every metre it walks.**

```text
Input      Output
5 2        24
1 3 1 10
3 5 2 9
4 1 2 8
6 4 5 7
7 2 3 12
```

The samples of seconds 1, 4 and 7 lie at the metres 3, 1 and 2 and get deeper. The robot walks 3 metres in all, so it earns 30 - 6 = 24.

## Understand The Problem

- Sample `i` can stand just before `j` if `d[i] ≤ d[j]` and `|x[i] - x[j]| ≤ t[j] - t[i]`.
- The robot then pays `c` times the distance.
- The answer can pass 2^31.

> **Note:** A chain of samples is all that matters. Between two samples the robot walks straight.

## Coming Up With The Solution

### Example 1: two ways to a third sample

Let `c = 1`. Sample A is at second 1, metre 1, worth 5; B at second 2, metre 6, worth 6; C at second 6, metre 4, worth 7, all at one depth. From A the robot reaches C with 5 - 3 = 2, from B with 6 - 2 = 4. So C ends with 11.

**Why this example?** A lies left of C and B lies right of it. The two walks need two different rules.

### Brute force

Try every earlier sample for each sample. For 40000 samples this is about 800 million pairs.

### Optimal

Four rules seem to be needed: depth, time, place and speed. But for a walk to the right, `x[i] ≤ x[j]` and `t[i] - x[i] ≤ t[j] - x[j]` add up to `t[i] ≤ t[j]`, so the time rule is free. A walk to the left is the same with `t + x`. Sort by depth and then time, and solve the first half. Then sweep both halves by `t - x`: the first half puts `best + c · x` at its place, the second half asks for the largest value at places up to its own. Do the same by `t + x` for the left. After that solve the second half.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sinking-robot-ore-collection-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: solving both halves first and feeding afterwards. Then the chains inside the second half miss everything before them.

**Look for a rule that follows from the others before you add one more dimension.**
