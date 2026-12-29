## Problem

**Show that the program repeats each old bill, and only then say what the new order changes.**

```text
Input
1
{"orders": [{"signed": "2024-03-20", "from": "2024-04-01", "fixed": 5000, "slabs": [[50, 300], [null, 500]]}, {"signed": "2025-03-18", "from": "2025-04-01", "fixed": 6000, "slabs": [[50, 320], [null, 540]]}], "bills": [{"id": "C1", "read_on": "2025-03-28", "printed_on": "2025-03-30", "units": 70, "amount": 30000}, {"id": "C2", "read_on": "2025-04-28", "printed_on": "2025-04-30", "units": 70, "amount": 30000}]}

Output
[{"due": 0, "id": "C1"}, {"due": "check", "id": "C2"}]
```

C1 of sample 1 comes out as printed and stays so. C2 does not come out as printed, so it is given to a person and gets no amount.

## Understand The Problem

- The day of reading chooses the prices; the day of printing chooses which orders were known.
- "Then" and "now" use the same function with another list of orders.
- `"check"` protects the customer from a charge that rests on an old mistake.

> **Note:** The number of `"check"` bills is the first figure to show the finance head.

## Coming Up With The Solution

### Example 1: one bill, one late order

Order A, signed and in force from 1 January: 10 paise a unit. Order B, signed on 5 March, in force from 1 February: 12 paise. A bill read on 20 February and printed on 25 February has 100 units and says 1000. Then: only A was signed, 1000, as printed. Now: B is in force on 20 February, 1200. Due: 200.

**Why this example?** The late order counts for the new amount and must not count for the proof.

### Brute force

Sort the orders and let each one that may count take over from the one before; then add the price of every single unit. That is easy to believe, but 20,000 units are 20,000 steps for one bill.

### Optimal

Keep the orders that hold on the reading day and take the largest pair of `from` and `signed`. Add for each slab the units inside it times its price. Do it with the orders known at printing, compare, and do it again with all orders.

## Writing The Solution

Read the input, call `go_over`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(o + s) per bill, s slabs and the extra space is O(o).

Common mistake: Using today's order list for the proof. Every bill that the June order touches then seems to be printed wrongly, and the report is useless.

**To run the past again you need to know what was true and also what was known.**
