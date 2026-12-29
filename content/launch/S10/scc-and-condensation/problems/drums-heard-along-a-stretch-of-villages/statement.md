Find the number of groups of villages that can message each other, and the size of the biggest group.

`n` villages stand in a line, numbered `1` to `n`. The drum of village `i` is heard in exactly the villages from `l[i]` to `r[i]`. This stretch need not contain village `i` or be near it.

A village that starts or hears a message beats its own drum to pass it on, so a message can travel through many villages.

Two villages are **partners** if a message from either can reach the other. A **party** is a largest possible set of villages in which every two are partners. A village with no partner is a party of its own.

**Return the number of parties and the number of villages in the biggest party.**

Write the function `drumGroups(n, l, r)` (in Python and C: `drum_groups`).
