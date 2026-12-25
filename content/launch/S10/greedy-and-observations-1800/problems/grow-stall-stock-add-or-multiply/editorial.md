## Problem

**Find the least cost to reach every target with trips and festival orders.**

```text
Input     Output
2 3 2 1   4
7 6
```

With one festival order the trips are 3 and the order costs 1, so the total is 4. Without an order it would be 7.

## Understand The Problem

- A trip adds at most `k` crates to one stall.
- A festival order multiplies all stalls and is paid once.
- `k < m`, so an order can be worth much more than a trip.

> **Note:** All stalls share the same number of orders.

## Coming Up With The Solution

### Example 1: one stall

Take `m = 3`, `k = 2`, `C = 2` and target 11. With no order it costs 6 trips. With one order: the remainder 2 takes 1 trip, then 3 takes 2 trips, total 5. With two orders: 1 trip, then 0, then 1 trip, plus 4 for the orders, total 6. So 5.

**Why this example?** It shows that the best number of orders is neither the smallest nor the largest.

### Brute force

Search all states of the stalls with their costs. The number of states is the product of the targets, so only tiny values work.

### Optimal

Fix the number of orders `J`. A crate added before `j` later orders becomes `m^j` crates. So the target is a sum of additions at each level times a power of `m`. If one level adds `m` or more, replace `m` of them by one crate a level higher: since `k < m`, this saves a trip below and costs at most one above. So every level below `J` adds exactly the remainder, and the top level adds the quotient. Backwards, that is: pay `ceil(remainder/k)`, divide, repeat. Compute the cost for every `J` until all stalls are zero; `J` is at most 30.

## Writing The Solution

Read the input, call `cheapestStock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grow-stall-stock-add-or-multip-run]]

The time complexity is O(n · log(max a) / log m) and the extra space is O(n).

Common mistake: always dividing as far as possible, or picking the number of orders stall by stall.

**Undo the process, and when the shared choice is small, try all of its values.**
