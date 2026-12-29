## Problem

**Explain the whole difference between billing and bank: 1 row for each item, 1 reason for each row.**

## Understand The Problem

The reasons are not decoration. Each one sends the clerk somewhere else: wait, call the bank, delete a receipt, or pay a customer back. A row with 2 possible reasons would start a discussion, so the list has an order and the first true line wins.

> **Note:** Agree on the reasons and their order with the customer before you write the query. The `CASE` is then only a copy of that page.

## Coming Up With The Solution

**First 1 row for each item with all the facts, then the rules.** The facts are: how many receipts and bank lines, both sums, the lowest and the highest amount, the newest receipt.

Take a reference with 2 receipts of 90300 and 1 bank line of 90300. **Why this example?** A join of the raw tables pairs the bank line with both receipts. Its amount is added twice, the gap becomes 0, and the double entry says `'agrees'`. Grouped first, the item shows 2 receipts, 1 line and a gap of -90300.

NULL needs care too. `GROUP BY pay_ref` puts all NULLs into 1 group, and a bank charge would melt into an unknown credit. Each such row gets its own name.

## Writing The Solution

The first tab stacks both tables. The second groups each side by itself and then joins, which is safe since every item is 1 row by then.

[[code-tabs]]

## Testing / Reflection

**Always check the sum.** In sample 1 the gaps add up to -274845, and 338800 - 613645 is -274845 too. If the 2 numbers agree, no row was lost or repeated. Show that line to the owner.

**Time complexity:** `O(N log N)` for `N` rows of both tables.

**Common mistakes:** joining before grouping, all NULLs in one heap, and rules in another order.
