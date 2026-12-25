The college canteen serves a thali with `k` compartments. An order slip is a string of `k` characters, one for each compartment in order: a capital letter from `A` to `F` is the dish in it, and a dot `.` means the compartment is empty.

Slip `y` is **one step bigger** than slip `x` if you can get `y` from `x` by putting a dish into exactly one empty compartment of `x`. All other compartments stay exactly the same.

**Count the pairs of slips in which one is one step bigger than the other.** There are `n` slips. Two slips with the same text are still different slips, so each of them makes its own pairs.

Write the function `extraDishPairs(n, k, slips)` (in Python and C: `extra_dish_pairs`) that returns the count.
