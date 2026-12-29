Process a list of scans and removals and report the final bill.

A billing scanner records two kinds of lines:

- `+ code price` : one item with this code was scanned at this price.
- `- code` : the customer gives back **the most recently scanned copy** of this code that is still on the bill.

The same code can have different prices on different scans. A `-` line for a code with no copy on the bill does nothing, and is counted as a **wrong removal**.

**Return the final bill amount, the number of items still on the bill, and the number of wrong removals.**

Write the function `billSummary(ops, codes, prices)` (in Python and C: `bill_summary`) that returns these three numbers.
