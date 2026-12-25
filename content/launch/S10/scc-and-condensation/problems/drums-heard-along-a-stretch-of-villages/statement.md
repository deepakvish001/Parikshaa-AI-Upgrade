`n` villages stand in a line on a mountain ridge, numbered `1` to `n`. Each village has a signal drum. Because of the valleys and the wind, the drum of village `i` is heard in exactly the villages from `l[i]` to `r[i]`. This stretch need not contain village `i` or be near it.

A village that starts a message, or hears one, beats its own drum to pass it on. So a message can travel through many villages.

Two villages are **partners** if a message that starts at either of them can reach the other. A **party** is a largest possible set of villages in which every two are partners. A village with no partner is a party of its own.

**Find the number of parties and the number of villages in the biggest party.**

Write the function `drumGroups(n, l, r)` (in Python and C: `drum_groups`) that returns these two numbers.
