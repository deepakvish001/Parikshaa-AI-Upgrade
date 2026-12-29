Split `n` boxes into `k` groups with equal total weight.

Box `i` weighs `w_i` grams, and each goes whole into one group. **If possible, print `YES` and the grouping below; if not, print `NO`.**

Which grouping to print:

- Line the boxes up heaviest to lightest; equal weights keep input order (box 1 before box 3).
- Walk down the line giving each box a group number from `1` to `k`.
- Print the good grouping whose group numbers, read along the line, are **smallest in dictionary order**.

It is the first one found by the search below, and the heaviest box is in group `1`.

Write recursive `place(p, ...)`: it gives a group to the `p`-th box of the line and calls itself for `p + 1`. Try groups `1, 2, ..., k` and prune:

- If `k` does not divide the total, answer `NO`; else `target = total / k`.
- A box heavier than `target` gives `NO`.
- Never let a group pass `target`.
- **Symmetry:** for one box, try only the first empty group.

Write `splitGroups(w, k)` (in Python and C: `split_groups`) that returns the group of every box, or nothing. Print groups in the **input order** of the boxes.
