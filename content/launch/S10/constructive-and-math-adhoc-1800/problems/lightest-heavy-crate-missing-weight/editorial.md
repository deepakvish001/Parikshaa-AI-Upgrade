## Problem

**List n crate weights with smallest missing weight k and a given total, so that the heaviest crate is as light as possible.**

```text
Input    Output
7 3 20   5
         0 1 2 5 4 4 4
```

Weights 0, 1 and 2 use 3 kilos. The other four crates share 17 kilos, and one of them has to be 5.

## Understand The Problem

- `k` itself must not appear, but weights above `k` may.
- `0` is a normal weight, and it is missing when `k` is 0.
- Only the heaviest weight is judged; the list may be any valid one.

> **Note:** The gap at k is what stops a simple average from working.

## Coming Up With The Solution

### Example 1: spare crates that cannot all be heavy

Take n = 8, k = 4 and total 16. The fixed crates 0, 1, 2 and 3 use 6, so 10 remain for four crates. They fit below 4, since four 3s make 12. So the heaviest is 3. With total 20 the rest is 14, which is more than 12. A heavy crate needs 5 or more, so at most 2 crates are heavy. With maximum 5 two heavy crates give 10 and two light ones give 6, which covers 14.

**Why this example?** It shows both cases and why the number of heavy crates matters.

### Brute force

Try limits from 0 upwards and all lists of n weights under each limit. It grows far too fast beyond five crates.

### Optimal

Take one crate of each weight below k. Let rest be what is left and m = n-k. If rest is at most m times (k-1), the maximum stays k-1. Otherwise some crates are at least k+1. With j heavy crates the reachable sums go from j(k+1) to m(k-1) plus j(M-k+1). A larger j raises the top, so take the largest j the rest can pay for. If j is 0, print -1. Then M is one division, and the crates are filled greedily.

## Writing The Solution

Read the input, call `packCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lightest-heavy-crate-missing-w-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using the average as the maximum and handing some crate exactly k kilos.

**With one forbidden value, count how many items jump over it.**
