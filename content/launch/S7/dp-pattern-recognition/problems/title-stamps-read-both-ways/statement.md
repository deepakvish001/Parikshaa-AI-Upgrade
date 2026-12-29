Print a string from left to right at the smallest cost, by typing letters or copying blocks already printed.

You print the title `s`. At each step you do one of these:
- press **one letter**, for `a` rupees;
- make a **copy** of a block of letters already printed, for `b` rupees, and press it next. The copy can be read **forwards or backwards**.

The copied block must lie fully on the letters pressed **before** this step. It can have any length.

**Return the smallest cost to get exactly `s`.**

Write the function `printCost(s, a, b)` (in Python and C: `print_cost`).
