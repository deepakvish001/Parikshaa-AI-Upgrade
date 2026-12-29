**Return the `k`-th entry of the sorted list of bills of all groups.**

- `n` barges are moored in a row. Barge `i` weighs `w[i]` tonnes.
- A group is any non-empty set of **neighbouring** barges.
- Its bill is **(number of barges) × (total weight of the group)**.
- The list has one entry per group, sorted from cheapest to costliest. Equal bills stay as separate entries.

Write the function `kthBill(w, k)` (in Python and C: `kth_bill`) that returns it.
