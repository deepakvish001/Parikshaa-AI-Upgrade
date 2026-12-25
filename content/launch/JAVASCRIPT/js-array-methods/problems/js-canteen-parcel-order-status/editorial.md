## Problem

**How do you tell whether all, some or none of the dishes of an order are done?**

```text
Input       Output
3           full
2 2 5 1 3   part
2 4 6 3 0   none
1 2 0
```

Order 1 has 5 of 2 and 3 of 1, so it is full. Order 2 has one dish with 0 of 3 plates, so it is part. Order 3 has 0 of 2, so it is none.

## Understand The Problem

- A dish is done when `have >= need`.
- An order may have no dishes at all.

> **Note:** the empty case is a separate answer, not a kind of full.

## Coming Up With The Solution

### Example 1: one plate short

Take two dishes: 3 asked and 3 ready, then 2 asked and 1 ready. The length is 2, so it is not empty. `every` stops at the second dish and says false. `some` finds the first dish and says true, so the answer is `part`.

**Why this example?** it has an exact amount and a short one.

### Brute force

Count the done dishes with a loop. A count equal to the length means full, zero means none, anything else means part. It works, but it always reads every dish.

### Optimal

Write the test for one dish once, as a small function. `every` asks whether all items pass it and `some` whether at least one does; both stop as soon as the answer is known. For an empty array `every` says true, because no item breaks the rule, so the length must be checked before anything else.

## Writing The Solution

Read the input, call `orderStatus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total dishes) and the extra space is O(1).

Common mistake: asking `every` first without looking at the length, which calls an empty order full.

**An empty array passes `every` and fails `some`.**
