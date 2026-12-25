Meena's kirana shop has a billing scanner. It records two kinds of lines:

- `+ code price` : one item with this code was scanned at this price.
- `- code` : the customer gives back **the most recently scanned copy** of this code that is still on the bill.

The same code can have different prices on different scans, because offers change during the day. A `-` line for a code with no copy on the bill does nothing, and the scanner counts it as a **wrong removal**.

**Find the final bill amount, the number of items still on the bill, and the number of wrong removals.**

Write the function `billSummary(ops, codes, prices)` (in Python and C: `bill_summary`) that returns these three numbers.
