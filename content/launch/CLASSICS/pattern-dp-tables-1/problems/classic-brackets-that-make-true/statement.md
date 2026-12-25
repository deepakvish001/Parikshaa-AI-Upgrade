In the hostel, one wing is voting on a midnight feast. The votes stand in a line on the notice board: `T` (yes) or `F` (no). Between every two neighbouring votes the warden has written a rule: `&` (AND), `|` (OR) or `^` (XOR, true when exactly one side is true).

There are no brackets, so the final result depends on the order of work. A **full bracketing** always joins two neighbouring parts with the rule between them, until one value is left.

**Count the full bracketings whose final value is `T`.** Two bracketings are different if their brackets differ, even if every step gives the same values. Print the count modulo `1000000007`.

Write the function `yesWays(expr)` (in Python and C: `yes_ways`) that returns this count.
