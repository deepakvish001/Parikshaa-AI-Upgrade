## Problem

**Repair a program that prices orders, so that it is right to the last digits and quick for 30000 orders.**

```text
Input     Output
1         400.000000
2 2 2     1050.000000
3 1
2 3
600 550
0 1 1 2
1 3 1 4
```

One piece of item 0 is worth 100 rupees and one of item 1 is worth 150. So the orders cost 100 + 300 = 400 and 7 · 150 = 1050.

## Understand The Problem

- The hours are never asked for; only the cost is.
- `A` and `c` stay the same, only the orders change.
- An item may stand twice in one order.

> **Note:** Training a neural network rests on the same move. One backward pass gives the effect of every input on one output.

## Coming Up With The Solution

### Example 1: a workshop with two ways

Way 0 makes 2 stools an hour for 60 rupees. Way 1 makes 1 stool and 4 shelves for 150. A stool is worth 60 / 2 = 30. Then the 4 shelves are worth 150 - 30 = 120, so 30 each. An order of 5 stools and 2 shelves costs 150 + 60 = 210.

**Why this example?** No hours were worked out, and any other order is now one short sum.

### Brute force

Find the hours for each order again. With 150 items that is over a million steps an order, and 30000 orders wait.

### Optimal

The cost grows in step with the order, so each item has one price. At these prices an hour of way j is worth c_j. That is one equation for each column of `A`: solve once with the transposed table. Each order is then prices times counts, added up. An inverse taken once, before the loop, is accepted too; it is only more work than one solve.

## Writing The Solution

Read the input, call `order_costs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + k m) and the extra space is O(n^2).

Common mistake: Solving with `A` in place of its transpose. When the table is symmetric both agree, and the fault stays hidden.

**Ask what you need from the answer before you work out the whole answer.**
