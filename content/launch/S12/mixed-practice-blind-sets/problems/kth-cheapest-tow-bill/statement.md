`n` barges are moored in a row along a quay. Barge `i` weighs `w[i]` tonnes. A tug can take any non-empty group of **neighbouring** barges, and its bill for the group is **(number of barges) × (total weight of the group)**.

The harbour master writes the bill of every possible group on a list, one entry per group, and sorts the list from cheapest to costliest. Equal bills stay as separate entries.

**What is the `k`-th entry of the sorted list?**

Write the function `kthBill(w, k)` (in Python and C: `kth_bill`) that returns it.
