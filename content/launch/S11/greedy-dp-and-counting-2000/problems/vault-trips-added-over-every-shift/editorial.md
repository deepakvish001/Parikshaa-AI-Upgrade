## Problem

**Add the money carried to and from the vault over all shifts.**

```text
Input    Output
3 5      14
4 3 -6
```

The six shifts carry 0, 2, 3, 0, 3 and 6, which add to 14.

## Understand The Problem

- Each shift starts with an empty drawer.
- Trips in both directions are counted as positive amounts.
- The final total is printed modulo `1000000007`.

> **Note:** A trip made at customer `i` by the shift starting at `l` belongs to every shift from `l` that ends at `i` or later, which is `n − i + 1` shifts.

## Coming Up With The Solution

### Example 1: two shifts that meet

Take `c = 3` and changes 2, 2, −1. The shift from customer 1 holds 2, then 3 after carrying 1. The shift from customer 2 holds 2 after its first customer. Then both drop by 1, to 2 and 1, and the new shift starts at 0 and brings 1. So the trips are 1 at customer 2 and 1 at customer 3.

**Why this example?** It shows both kinds of trip and a drawer touching the limit.

### Brute force

Run every shift on its own. With 70000 customers that is about 2.4 billion steps.

### Optimal

Move all started shifts forward together. Before customer `i`, add one new drawer with 0. Then all drawers change by the same amount, so their order never changes: store them sorted with a shared offset. Only the largest can pass `c` and only the smallest can fall below 0. Pop them, add their trips, and push them back as one group with their total count. Every group is popped by merging, so the work is linear. Multiply the trips of step `i` by `n − i + 1`.

## Writing The Solution

Read the input, call `totalCarried`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vault-trips-added-over-every-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only the total of a shift. The drawer may overflow in the middle and be drawn down again.

**When many simulations clamp to the same limits, they merge: carry them as counted groups.**
