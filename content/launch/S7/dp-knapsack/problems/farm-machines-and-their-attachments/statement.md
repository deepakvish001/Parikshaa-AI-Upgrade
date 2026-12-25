A farmers' group in Vidarbha has `B` thousand rupees. A dealer sells `n` machines. Machine `j` costs `mcost[j]` and gives `mgain[j]` units of benefit. He also sells `m` attachments. Attachment `k` fits only machine `owner[k]`, costs `acost[k]` and gives `again[k]` units.

Each machine and each attachment can be bought at most once. **An attachment may be bought only if its machine is bought too.** A machine may be bought with any number of its attachments, also none. Costs are in thousand rupees.

**Find the largest total benefit for at most `B`.** Write the function `bestGain(n, m, B, mcost, mgain, owner, acost, again)` (in Python and C: `best_gain`) that returns it.
