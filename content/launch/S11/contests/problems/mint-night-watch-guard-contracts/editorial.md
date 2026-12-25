## Problem

**Accept offers so that every night has between lo and hi watchmen, at the smallest total fee.**

```text
Input   Output
2 3     5
1 1
1 2
1 2 9
1 1 2
2 2 3
```

One watchman a night is needed, and the two short offers together cost less than the long one.

## Understand The Problem

- An offer covers its whole block of nights or nothing.
- Every night has both a floor and a ceiling.
- It may be impossible.

> **Note:** The lower and the upper rule pull in different directions, so picking cheap offers one by one can get stuck.

## Coming Up With The Solution

### Example 1: a choice that has to be undone

Three nights need exactly one watchman. Offers 1-2 for 1, 2-3 for 1, night 3 for 10 and night 1 for 3. Taking 1-2 first forces night 3 for 10, total 11. Taking night 1 and 2-3 costs 4.

**Why this example?** It shows that the cheapest offer is not always part of the best plan.

### Brute force

Try all subsets of offers and check each night. With 600 offers this is hopeless.

### Optimal

Put the nights on a line with one extra point at the end. Let `K` units flow from the first point to the last. An accepted offer is a unit edge that jumps over its block, so the line carries `K` minus the watchmen on each night. The two rules say the line edge of night `t` carries between `K - hi_t` and `K - lo_t`. Force the lower bound and record it as node balances: point `t` supplies `hi_t - hi_(t-1)`, and `K` cancels out. All costs are non negative, so successive cheapest paths with potentials give the answer. If the supplies cannot all be sent, the answer is -1.

## Writing The Solution

Read the input, call `cheapestWatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mint-night-watch-guard-contrac-run]]

The time complexity is O(F · (n + T) log(n + T)) and the extra space is O(n + T).

Common mistake: a greedy by night, or a path search without the reverse edges that undo earlier choices.

**Coverage with a floor and a ceiling is a flow on the line with bounds.**
