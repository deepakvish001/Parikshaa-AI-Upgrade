## Problem

**Follow the fixed rule and list the beds that the tokens choose.**

```text
Input                   Output
6 10 11                 3
3 5 6 2 1 1 5 6 6 6 4   7 1 10
```

With m = 6 and n = 10, one token is not enough, so two are used: 36 values, of which the first 30 are kept.

## Understand The Problem

- Each group of `k` tokens is one base `m` number with digits `token - 1`.
- A group is either used fully or thrown away fully.
- Tokens left at the end that cannot fill a group are ignored.

> **Note:** Values below a multiple of n give each remainder the same number of times. That is why the rest is thrown away.

## Coming Up With The Solution

### Example 1: two faces, three beds

Take m = 2 and n = 3 with tokens 2 1 and 2 2. Here k = 2 and limit = 3. The first pair gives 2, so bed 3 is chosen. The second gives 3, which is thrown away.

**Why this example?** It shows the smallest case where one value must be dropped to keep the three beds equal.

### Brute force

Cut the list into groups and compute each value with powers. It is correct and fast enough if the list is not copied again and again.

### Optimal

Find `k` by multiplying by `m` until the result reaches `n`. Set `limit = m^k - m^k % n`. Move an index through the tokens in steps of `k`, build the value digit by digit, and keep `value % n + 1` when it is below `limit`. Since `m^k` can be close to 10^11, use 64 bits.

## Writing The Solution

Read the input, call `drawBeds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:checkup-bed-from-token-machine-run]]

The time complexity is O(r) and the extra space is O(r).

Common mistake: keeping every group and taking `value % n`. The first beds then come out more often.

**Make a bigger range, drop the uneven tail, then take the remainder.**
