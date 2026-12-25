A dye lab has `m` racks of numbered flasks and `k` different dyes. Every flask must be filled with exactly one dye. There are two sorts of racks:

- sort `1`, a **line**: `a` flasks stand in a row, and flasks next to each other are neighbours;
- sort `2`, a **ring**: `a ≥ 3` flasks stand in a circle, and each flask has two neighbours.

The filling must follow two rules:

- neighbours in the same rack never get the same dye;
- a dye that is used in one rack is **not used in any other rack**.

Flasks of one rack that are not neighbours may share a dye. Not every dye must be used.

**Count the ways to fill all flasks, modulo `998244353`.** Two ways are different if some flask gets another dye.

Write the function `countPlans(k, racks)` (in Python and C: `count_plans`) that returns this number; each rack is given by its sort and its number of flasks.
