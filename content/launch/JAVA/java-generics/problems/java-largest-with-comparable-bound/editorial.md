## Problem

**Which single method finds the best item below the largest, in a list of anything that can be ordered?**

```text
Input        Output
2            40
N 5          ravi 50 40
40
75
12
75
40
I 3
ravi 50 40
asha 50 30
dev 50 40
```

In the first list `75` appears twice and both are the largest, so the runner-up is `40`. In the second list equal runs are split by balls: `30` balls beats `40`.

## Understand The Problem

- The bound promises a `compareTo` method, so the method body may call it.
- `? super T` also accepts a `compareTo` written for a parent class, as in `TailInnings`.
- Equal means `compareTo` returns `0`, not `==` and not the same name.

> **Note:** the second item of a sorted list is wrong, because the largest can repeat.

## Coming Up With The Solution

### Example 1: rising then repeating

Take `3 8 5 8 5`. After `3` the best is `3`. `8` beats it, so the runner-up is `3` and the best is `8`. `5` is below the best and above `3`, so the runner-up is `5`. The next `8` equals the best and changes nothing. The last `5` does not beat the runner-up, so the first `5` stays.

**Why this example?** it has a new best, a repeated largest and a repeated runner-up.

### Brute force

Find the largest, then for every smaller item check that no other smaller item beats it. It is correct, but with twenty thousand items it makes hundreds of millions of comparisons.

### Optimal

One pass is enough. Keep `best` and `second`. A strictly larger item moves `best` down to `second`. An item strictly between them replaces `second`. Everything else is ignored, so the first of equal items stays. The signature matters: with `T extends Comparable<T>` the call for `List<TailInnings>` would not compile, because `TailInnings` is comparable with `Innings`, not with itself.

## Writing The Solution

Read the input, call `runnerUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(1).

Common mistake: testing `compareTo(...) == 1`; `Integer` happens to return `1`, but `String` returns the gap between letters.

**Bound the type by what you need to call on it, and only trust the sign of `compareTo`.**
