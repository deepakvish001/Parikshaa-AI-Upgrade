## Problem

**Which items are below the target, and by how much?**

```text
Input    Output
3 10 4   2
rice 4   rice 6
dal 10   oil 10
oil 0    1
         oil 4
```

With target 10, rice has 4, so 6 are bought; oil has 0, so 10 are bought; dal already has 10 and does not appear. With target 4, only oil is below.

## Understand The Problem

- An item with exactly `target` kilos is not short.
- The value in the answer is what is missing, not what is left.
- A full item must not appear at all.

> **Note:** the function is called twice, so it must leave `stock` as it found it.

## Coming Up With The Solution

### Example 1: one short item and one full item

Let the store hold ghee 2 and jam 9, with target 6. For ghee, `2 < 6` is true, so the new pair is `ghee: 6 - 2`, which is 4. For jam, `9 < 6` is false, so no pair is made. The answer is `{'ghee': 4}`.

**Why this example?** it shows both outcomes of the condition on one register.

### Brute force

Start with `order = {}`, loop over `stock.items()` and assign `order[item] = target - left` inside an `if`. It costs one pass and works, only it spreads one idea over several lines.

### Optimal

A dictionary comprehension has a key and a value before `for`, joined by `:`. Here the key is the item and the value is `target - left`. The loop takes pairs from `stock.items()`, and the `if` at the end drops items that are not short. A new dictionary is built, so the old one stays untouched, and it keeps the order of insertion.

## Writing The Solution

Read the input, call `refill_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `target - left if left < target else 0` as the value, which keeps full items with a zero.

**To drop a pair, put the `if` after the `for`, not inside the value.**
