## Problem

**Count the ways to give n different bags to k riders so that no rider has exactly one.**

```text
Input   Output
1       21
4 3
```

With 4 bags and 3 riders only 4 on one rider or 2 and 2 on two riders are allowed, 3 + 18 = 21 plans.

## Understand The Problem

- Bags and riders are all different.
- A rider with zero bags is fine.
- n can be a billion, so no table over the bags is possible.

> **Note:** The bad event of a rider is "has exactly one bag". Inclusion and exclusion counts the plans with no bad event.

## Coming Up With The Solution

### Example 1: taking away the bad plans

Take 3 bags and 2 riders. All plans: 8. One chosen rider has exactly one bag: 3 bag choices, the other two bags go to the other rider, so 3 plans, twice 3 = 6. Both riders have exactly one: impossible with 3 bags. Allowed plans: 8 - 6 = 2.

**Why this example?** The two allowed plans are all bags on one rider, which we can see by hand.

### Brute force

Serve the riders one by one and choose how many bags each takes, except one. This needs about k·n² steps, hopeless for n near a billion.

### Optimal

Choose which i riders are bad, C(k, i). Choose their single bags in order, n(n-1)...(n-i+1). Put the other n - i bags on the other k - i riders, (k-i)^(n-i). Add with sign (-1)^i for i from 0 to min(n, k). Both C(k, i) and the product of bag choices are updated from one i to the next, and each power takes O(log n). So a test costs O(k log n), however large n is.

## Writing The Solution

Read the input, call `bagPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bags-to-riders-never-exactly-o-run]]

The time complexity is O(k log n) a test and the extra space is O(k).

Common mistake: forgetting to choose which bags the bad riders get, or stopping one term early.

**Force the bad riders, count the rest freely, and alternate the sign.**
