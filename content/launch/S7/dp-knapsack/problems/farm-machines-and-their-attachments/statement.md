Buy machines and attachments within a budget for the largest total benefit.

There are `B` thousand rupees to spend. Machine `j` (of `n`) costs `mcost[j]` and gives `mgain[j]` units of benefit. There are also `m` attachments: attachment `k` fits only machine `owner[k]`, costs `acost[k]` and gives `again[k]` units.

- Each machine and each attachment can be bought at most once.
- **An attachment may be bought only if its machine is bought too.**
- A machine may be bought with any number of its attachments, also none.
- Costs are in thousand rupees.

**Return the largest total benefit for at most `B`.**

Write the function `bestGain(n, m, B, mcost, mgain, owner, acost, again)` (in Python and C: `best_gain`) that returns it.
