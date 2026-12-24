## Problem

**Count pairs of bills at most `d` places apart whose sum divides by `m`.**

```text
Input           Output
5 10 2          2
13 25 7 45 17
```

The remainders are 3, 5, 7, 5, 7. A 3 needs a 7 and a 5 needs a 5. Within 2 places there is one pair of each kind.

## Understand The Problem

- `d` limits the gap between positions, not between amounts.
- Only remainders after dividing by `m` matter.
- The number of pairs can be close to 5 billion.

> **Note:** A remainder of 0 pairs with 0, which the extra `% m` handles.

## Coming Up With The Solution

### Example 1: a partner that has just left

Take `m = 5`, `d = 1` and bills 4, 6, 9. Bill 6 needs remainder 4 and finds the 4, one pair. Before bill 9, the 4 leaves. Bill 9 needs remainder 1 and finds the 6, one more pair. The answer is 2.

**Why this example?** The bills 4 and 6 are used once each as they enter and leave the window.

### Brute force

Add every bill to each of the next `d` bills. With `d` near `n` that is about 5 billion sums.

### Optimal

`(a + b)` divides by `m` exactly when the remainder of `a` is `(m - r) % m`, where `r` is the remainder of `b`. So keep how many of the previous `d` bills have each remainder. For bill `j`, first remove bill `j - d - 1`, then add the matching count to the answer, then insert bill `j`. Every bill costs constant time.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chemist-two-bills-round-amount-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: storing the answer in an `int`.

**Count partners by remainder, and forget those that are too old.**
