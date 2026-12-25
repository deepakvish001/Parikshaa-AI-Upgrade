## Problem

**Group the orders by the carton they really need, and report the groups.**

```text
Input                 Output
5                     2 3 1
2 5 3 8 1
3 8 1 5 1 5 2
1 5 1
4 8 1 5 4 5 -1 9 -2
2 6 2 6 -2
```

Orders 1, 2 and 4 all become 3 pieces of item 5 and 1 of item 8. Order 3 is a second carton, and order 5 is empty.

## Understand The Problem

- A line is a change, not the final amount, so lines of one item must be added.
- A total of `0` or less means the item is absent.
- An order with no item left is not counted anywhere.

> **Note:** Two slips can look very different and still ask for the same carton.

## Coming Up With The Solution

### Example 1: three short slips

Take slips `4 2 4 1`, `4 3` and `4 3 6 1 6 -1`. The first adds 2 and then 1 of item 4. The last adds and removes item 6. All three become 3 pieces of item 4, so there is 1 carton with 3 orders.

**Why this example?** It has both a split quantity and a removed item, the two things that make raw slips differ.

### Brute force

Keep every carton seen in a list and compare the new one with each. With 40000 different cartons that is 800 million comparisons.

### Optimal

Add up each slip in a map. Keep the items with a positive total and sort them by item number. This list is the same for equal cartons, so use it as the key. For each key keep the number of orders and the first order number.

## Writing The Solution

Read the input, call `packingSummary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:same-carton-orders-after-chang-run]]

The time complexity is O(L log L), L is the total number of lines and the extra space is O(L).

Common mistake: sorting the lines of the slip without adding them first. A carton written as `2 + 1` then differs from one written as `3`.

**To group things that look different but mean the same, first write each in one fixed form.**
