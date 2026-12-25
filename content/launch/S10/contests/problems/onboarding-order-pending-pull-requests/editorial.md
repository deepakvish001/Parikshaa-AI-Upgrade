## Problem

**Order the training so that the sum of the merge days of all pull requests is smallest.**

```text
Input   Output
3 3     11
2 1 3
0 0 0
1 1
2 7
1 4
```

In order 0, 1, 2 the training ends on days 2, 3 and 6, which gives 2 + 3 + 6 = 11.

## Understand The Problem

- `g_i` and `r_t` are sets of developers written as bitmasks.
- A request with `need` 2 waits for the second of its reviewers.
- The answer can exceed 32 bits.

> **Note:** The waiting count after a set of developers does not depend on their order.

## Coming Up With The Solution

### Example 1: one request with two approvals

Take days 4 and 1 and one request that needs both. Order 0, 1 ends on days 4 and 5, order 1, 0 on days 1 and 5. The request merges on day 5 both times: it waits 4 days and then 1 day.

**Why this example?** It shows that each training step is paid by every request still waiting.

### Brute force

Try all orders and simulate every request. This is O(n! · m), far beyond n = 18.

### Optimal

While developer i is trained after the set S, each waiting request adds d_i, so the cost of the step is d_i times w(S). Then best[S + i] = min(best[S] + d_i · w(S)) over allowed i. To find w(S), let U be the developers outside S. Requests needing 1 wait if their mask lies inside U. Requests needing 2 wait if at most one reviewer is in S: that is count(U) plus, for every i in S, count(U + i) - count(U). A sum over subsets gives count for all sets.

## Writing The Solution

Read the input, call `minTotalDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:onboarding-order-pending-pull-run]]

The time complexity is O(2^n · n + m) and the extra space is O(2^n).

Common mistake: Adding count(U + i) without subtracting count(U), which counts a request with no trained reviewer many times.

**Turn a sum of finishing days into waiting count times duration, then count the waiting ones for every set at once.**
