## Problem

**Choose one village for every typed name so that slips and steps together cost the least.**

```text
Input                   Output
1                       95
3 2 30 1                raipur ranipur
rampur raipur ranipur
90 20 50 10
40 90 10 10
20 60 90 30
10 25 60 0
raipur ranpur
```

`ranpur` is equally near to all three villages, so the slips cannot decide; the cheap step from `raipur` to `ranipur` does.

## Understand The Problem

- `step` holds costs and not probabilities: smaller means more common.
- A typed name that is a right name may still be changed, if the route becomes cheaper.
- The candidates never depend on the neighbours, only on the slips.

> **Note:** A cost is what a logarithm makes of a probability: probabilities are multiplied, costs are added.

## Coming Up With The Solution

### Example 1: two short names

Villages `ara` (0) and `ari` (1), typed `arx ara`, `slip` 5, `far` 1, ends free. Starting costs 4 and 1. Steps: 0 to 0 costs 9, 0 to 1 costs 1, 1 to 0 costs 2, 1 to 1 costs 1. For the second name the rest is 0 for `ara` and 5 for `ari`. For the first, `ara` has 5 + min(9, 6) = 11 and `ari` has 5 + min(2, 6) = 7. With the start: 15 and 8. The route is `ari ara`.

**Why this example?** `arx` is one slip from both villages, so only the steps can choose.

### Brute force

Try all routes. With 5 candidates and 20 names there are already about 95 million million of them.

### Optimal

Once the village at a place is fixed, what comes after does not care how you got there. So keep `rest[i, b]`, the cheapest cost from village `b` at place `i` to the end. Fill it from the last place back; each place is one table plus one row, with a minimum over each row. Then walk forward and take the smallest id that keeps the cost.

## Writing The Solution

Read the input, call `fix_route`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * V^2) and the extra space is O(n * V).

Common mistake: Filling from the front and walking back. The cost is right, but ties are settled at the last place.

**Fix the present, and the future forgets the past.**
