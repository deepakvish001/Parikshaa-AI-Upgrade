## Problem

**Choose at most `k` requests with gaps of `g` minutes between them for the most money.**

```text
Input      Output
4 2 5      130
0 10 60
15 25 70
8 30 100
30 40 20
```

Requests 1 and 2 fit together with the gap and pay 60 + 70 = 130.

## Understand The Problem

- An ad may start at exactly `r + g` of the ad before it.
- Taking fewer than `k` ads is allowed.
- Two requests with the same times are still different requests.

> **Note:** The total can reach 5 · 10^10.

## Coming Up With The Solution

### Example 1: one long ad against two short ones

Take `k` = 2 and `g` = 1: (0 to 10, pay 15), (0 to 4, pay 10), (5 to 9, pay 10). The long ad alone pays 15. The two short ones pay 20, and the second starts exactly at 4 + 1. So 20 wins, although the long ad pays the most on its own.

**Why this example?** It shows why taking the richest ad first is not safe and why the gap rule matters at the edge.

### Brute force

Try every set of at most `k` requests and check the gaps. With 20000 requests this is far beyond any computer.

### Optimal

Sort the requests by end. The requests that may stand before request `i` are exactly those with end at most `l[i] - g`, a block at the start of the sorted list, so one binary search finds its length `before[i]`. Let the old row hold the best money with at most `c - 1` ads among the first `i` requests. Then `new[i + 1]` is the larger of `new[i]` (skip) and `old[before[i]] + p[i]` (take). Repeat for `k` rounds. Each round is one pass, so the cost is `n · k` after sorting.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:screen-ads-limited-bookings-run]]

The time complexity is O(n log n + n · k) and the extra space is O(n).

Common mistake: searching for ends strictly below `l - g`, which refuses an ad that starts exactly on time.

**Sort by end, jump back with binary search, and add one row for every extra pick.**
