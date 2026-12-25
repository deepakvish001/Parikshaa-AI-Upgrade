## Problem

**Rewrite the log run by run in the shorter form.**

```text
Input        Output
AaaabbCCCd   4Abb3Cd
```

The runs are `Aaaa`, `bb`, `CCC` and `d`. They become `4A`, `bb`, `3C` and `d`.

## Understand The Problem

- Small and capital forms of one letter belong to the same run.
- One capital anywhere in the run makes all of its output capital.
- Groups hold at most 9, and groups of 1 or 2 get no number.

> **Note:** The case is a property of the whole run, so it is known only when the run is over.

## Coming Up With The Solution

### Example 1: a long run with a late warning

Take `dddddddddddD`. It is one run of 12 letters and its last letter is a capital, so all of it is written in capital. It is cut into 9 and 3. The first group is `9D` and the second is `3D`, so the answer is `9D3D`.

**Why this example?** The only capital sits in the second group, yet it changes the first group too.

### Brute force

A pattern that ignores case can cut the log into runs, and each run is then written group by group. It is also fast enough; the care is all in the rules.

### Optimal

Keep `start` at the first letter of a run. Move `end` while the letter is the same without looking at case, and set a flag when you see a capital. When the run stops, pick the case from the flag. The length is `end - start`. Take up to 9 from it at a time and write either the number with the letter, or the letter once or twice. Then continue from `end`. Every position is visited once, so the work is linear.

## Writing The Solution

Read the input, call `shortLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:status-log-short-form-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: deciding the case from the first letter of the run, or writing a number for a short last group.

**Finish reading a run before you write anything about it.**
