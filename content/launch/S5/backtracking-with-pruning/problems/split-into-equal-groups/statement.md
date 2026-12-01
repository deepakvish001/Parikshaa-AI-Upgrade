It is Diwali week at Sharma Sweets in Indore. Uncle Sharma has packed `n` boxes of mithai, and box `i` weighs `w_i` grams. A family has ordered them all for `k` relatives. Every relative must get **the same total weight**, and a box is never opened: each box goes whole to one relative.

**Can the boxes be split into `k` groups with equal totals? If yes, print `YES` and one such grouping. If not, print `NO`.**

Many groupings may work, so we fix which one to print:

- Line the boxes up from heaviest to lightest. Boxes of equal weight keep their input order (box 1 before box 3).
- Walk down this line and give each box a group number from `1` to `k`.
- Of all good groupings, print the one whose group numbers, read along this line, are **smallest in dictionary order**.

This is exactly the first grouping found by the search below, so you do not have to compare groupings yourself. In it the heaviest box is always in group `1`.

Write the search as a recursive function `place(p, ...)`. It gives a group to the `p`-th box of the line and calls itself for box `p + 1`. Try the groups in the order `1, 2, ..., k`, and prune:

- Before the search, if `k` does not divide the total weight, the answer is `NO`. Otherwise each group must weigh `target = total / k`.
- If one box is heavier than `target`, the answer is `NO`.
- Never put a box into a group that would pass `target`.
- **Symmetry:** all empty groups look the same. For one box, try only the first empty group and skip the other empty ones.

Write `splitGroups(w, k)` (in Python and C: `split_groups`) that runs these checks and the search, and returns the group of every box, or nothing when there is no split.

Print the groups in the **input order** of the boxes: the first number is the group of box 1.
