## Problem

**Name the single fix that turns `s` into `t`, or say that one fix is not enough.**

```text
Input    Output
tomato   CHANGE
tomako
```

The first four letters of `tomato` and `tomako` agree. At the fifth place `t` and `k` differ, and after it both have `o`. The lengths are equal, so it is a change.

## Understand The Problem

- A fix is one change, one added letter or one removed letter.
- `ADD` and `REMOVE` are seen from the side of `s`.
- Equal words need no fix.

> **Note:** If the lengths differ by 2 or more, the answer is always `NO`.

## Coming Up With The Solution

### Example 1: an extra letter in the middle

Take `dal` and `daal`. The words agree on `d` and `a`. At place 2, `s` has `l` and `t` has `a`. `t` is one longer, so skip that `a` in `t`. The rest is `l` on both sides, so the answer is `ADD`.

**Why this example?** Comparing place by place after an added letter would show many differences, although one fix is enough.

### Brute force

Make every word that is one fix away from `s` and compare it with `t`. There are about 53 words per place, each of length n, so it costs O(n^2) and is too slow for 100000 letters.

### Optimal

If one fix works, it can be done at the first place where the words differ. Walk to that place. Then skip one letter in `s`, in `t` or in both, as the lengths say, and check that the tails are equal.

## Writing The Solution

Read the input, call `fixTag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:price-tag-one-slip-fix-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting different positions for words of unequal length.

**One allowed edit means one mismatch to repair and an equal tail after it.**
