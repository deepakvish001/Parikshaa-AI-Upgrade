## Problem

**Add up the quantity of each item, ignoring capitals, and list the positive totals in first-typed order.**

```text
Input    Output
5        2
Soap 2   soap 3
pen 3    milk 4
SOAP 1
Pen -3
milk 4
```

Soap and SOAP join to 3. Pen and pen cancel to 0 and disappear. Milk stays with 4.

## Understand The Problem

- Capital letters do not make a new item.
- Negative quantities are returns.
- The order is fixed by the first time a name appears.

> **Note:** Filter only after all lines are read.

## Coming Up With The Solution

### Example 1: a return that comes before the purchase

Take gum -1, ink 2, Gum 3. Gum starts at -1, then ink is 2, then gum becomes 2. The bill is gum 2, ink 2.

**Why this example?** Gum dips below zero but keeps its first place.

### Brute force

For each line, search the list of items from the start. With 45000 different names that is about a billion comparisons.

### Optimal

Lower each name. Store its total in a map that remembers insertion order. In C++, keep a map from name to position in a list. At the end, keep the rows above zero.

## Writing The Solution

Read the input, call `cleanBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-bill-merge-same-item-run]]

The time complexity is O(n) on average and the extra space is O(n).

Common mistake: using a map that sorts its keys, which changes the order of the bill.

**Choose the map by the order you must print.**
