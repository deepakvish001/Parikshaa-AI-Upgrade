## Problem

**Split the row into at most k trips of a to b sacks each, so that the heaviest trip is as light as possible.**

```text
Input         Output
6 3 2 3       9
2 2 8 1 1 6
```

The plan 2+2, 8+1, 1+6 has trips of 4, 9 and 7 kg, so its strain is 9.

## Understand The Problem

- Trips take neighbouring sacks and keep the order.
- Both size rules hold for every trip, also the last one.
- `-1` depends only on the sizes, not on the weights.

> **Note:** A plan that works for a limit also works for any larger limit, so the limits form a no-block followed by a yes-block.

## Coming Up With The Solution

### Example 1: greedy leaves a single sack

Take 4 sacks of 1 kg, `a = 2`, `b = 3`, `k = 2`. With limit 3, filling takes 3 sacks and leaves 1, which breaks the rule. The plan 2+2 works with limit 2.

**Why this example?** It shows that the size rule makes the obvious check fail.

### Brute force

Try every limit and, for each, look at every size of every last trip. That is far too slow.

### Optimal

Binary search the limit `x`. To test it, let `f[i]` be the fewest trips for the first `i` sacks. The last trip starts after some `j` with `i-b <= j <= i-a` and a weight `pre[i]-pre[j]` of at most `x`. The smallest allowed `j` only moves right, and so does the largest. So a deque keeps the smallest `f[j]` of the range, and one test costs `O(n)`. The answer exists when `f[n] <= k` for `x` equal to the total weight.

## Writing The Solution

Read the input, call `lightestLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-trips-with-size-limits-run]]

The time complexity is O(n log S) and the extra space is O(n).

Common mistake: filling each trip to the limit, which can leave fewer than `a` sacks at the end.

**When greedy breaks on a minimum size, check the limit with a DP.**
