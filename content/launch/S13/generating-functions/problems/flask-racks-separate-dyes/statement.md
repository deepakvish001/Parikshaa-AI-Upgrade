**Count the ways to fill all flasks on `m` racks with `k` dyes, modulo `998244353`.** Each flask gets exactly one dye. A rack is one of two sorts:

- sort `1`, a **line**: `a` flasks in a row; flasks next to each other are neighbours;
- sort `2`, a **ring**: `a ≥ 3` flasks in a circle; each has two neighbours.

Rules:

- neighbours in the same rack never get the same dye;
- a dye used in one rack is **not used in any other rack**.

Flasks of one rack that are not neighbours may share a dye. Not every dye must be used. Two ways are different if some flask gets another dye.

Write `countPlans(k, racks)` (in Python and C: `count_plans`) that returns this number; each rack is given by its sort and number of flasks.
