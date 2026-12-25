## Problem

**Find the largest number of laddoos for plate k, with at least 1 on every plate, neighbours differing by at most 1, and at most s laddoos in all.**

```text
Input    Output
6 2 16   4
```

With 6 plates, the guest at plate 2 and 16 laddoos, the row 3 4 3 2 1 1 fits with 14. Giving the guest 5 would need 19, so the answer is 4.

## Understand The Problem

- `k` counts from 1, so `k - 1` plates are on the left and `n - k` on the right.
- Not all laddoos must be used.
- `n` can be a billion, so you cannot build the row.

> **Note:** If the guest can have v laddoos, the guest can also have v - 1. So the values that fit form one unbroken block from 1 upwards.

## Coming Up With The Solution

### Example 1: five plates with the guest in the middle

Take 5 plates, k = 3 and 12 laddoos. For v = 3 the cheapest row is 1 2 3 2 1, which costs 9, so it fits. For v = 4 it is 2 3 4 3 2, which costs 14 and does not fit. The answer is 3, and 3 laddoos stay in the box.

**Why this example?** Spare laddoos remain, yet the guest cannot get one more, because raising the guest forces the neighbours up too.

### Brute force

Try every value and build the row. With a billion plates and a billion laddoos this is hopeless.

### Optimal

For a fixed v, make every other plate as small as the rule allows: v - 1, v - 2 and so on, never below 1. For a side of length m, if v is larger than m the sum is m(2v - 1 - m)/2. Otherwise it is v(v - 1)/2 plus one laddoo for each of the remaining m - v + 1 plates. Binary search v between 1 and s. Use 64-bit integers for the sums.

## Writing The Solution

Read the input, call `mostLaddoos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-tallest-sweet-plate-at-run]]

The time complexity is O(log s) and the extra space is O(1).

Common mistake: letting a side fall below 1, or adding the sums in a 32-bit integer. Both make large values look cheap.

**When a yes answer for v means yes for all smaller values, search the value and not the array.**
