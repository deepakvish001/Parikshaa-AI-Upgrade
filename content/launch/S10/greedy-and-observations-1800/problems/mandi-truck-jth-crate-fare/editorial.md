## Problem

**Split the crates into trucks of `k` to make the sum of the `j`-th lightest weights smallest, and then largest.**

```text
Input         Output
6 3 2         9 11
5 1 9 4 7 4
```

With weights 1 4 4 5 7 9 the cheap plan pays 4 and 5, and the costly plan pays 7 and 4, so the answers are 9 and 11.

## Understand The Problem

- Every truck takes exactly `k` crates.
- Only the `j`-th lightest crate of a truck is paid for.
- The two answers are found by two different splits.

> **Note:** The fare crates are all you must choose. The rest only has to fit around them.

## Coming Up With The Solution

### Example 1: a different shape, `k = 2`

Take weights 1, 5, 6, 8 with `k = 2` and `j = 1`. Cheap: the fare is the lighter crate, so pay 1 and 5, total 6. Costly: pair (6, 8) and (1, 5), pay 6 and 1, total 7.

**Why this example?** It shows that the two plans use different crates as fare crates.

### Brute force

Try every split into trucks. Even 30 crates have far too many splits.

### Optimal

Let `t = n / k` and sort. In the cheap plan, look at the `i`-th smallest fare. The `i` trucks with the smallest fares each hold `j` crates that are not heavier than it, so at least `i·j` crates are not heavier. Hence it is at least the crate at sorted position `i·j`. All of these bounds are reached: let truck `i` take the next `j` lightest crates, and fill every truck with `k - j` of the heaviest. For the costly plan the same argument runs from the top: each fare crate brings `k - j + 1` crates that are not lighter, so the `i`-th largest fare is at most the crate at place `i·(k - j + 1)` from the top. Heavy blocks of that size, with light fillers, reach it.

## Writing The Solution

Read the input, call `fareRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mandi-truck-jth-crate-fare-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cutting the sorted list into blocks of `k`. That is good for neither end in general.

**Find the bound for each fare first, then build trucks that meet every bound.**
