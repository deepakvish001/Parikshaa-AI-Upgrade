A bookbinder presses a title `s` on a spine, from left to right. At each step she does one of these:
- press **one letter**, for `a` rupees;
- make a **rubbing copy** of a block of letters that is already on the spine, for `b` rupees, and press it next. The copy can be read **forwards or backwards**.

The copied block must lie fully on the letters pressed **before** this step. It can have any length.

**Find the smallest cost to get exactly `s`.**

Write the function `printCost(s, a, b)` (in Python and C: `print_cost`).
