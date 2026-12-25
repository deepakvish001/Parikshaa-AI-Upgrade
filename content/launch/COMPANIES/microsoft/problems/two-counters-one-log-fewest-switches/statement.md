A college mess has two token counters. Each counter prints one letter per plate it serves: the first counter printed the string `a` and the second printed `b`, each in order. Both printers feed one screen, which shows the single string `c`. The letters of `a` appear in `c` in their order, the letters of `b` too, and together they use all of `c`.

Nobody noted which letter came from which counter. The manager wants the calmest story. In one way of splitting `c`, a **change** is a place where two neighbouring letters of `c` come from different counters.

**Find the smallest possible number of changes. If `c` cannot be made from `a` and `b` this way, answer `-1`.**

Write `fewestSwitches(a, b, c)` (in Python and C: `fewest_switches`).
