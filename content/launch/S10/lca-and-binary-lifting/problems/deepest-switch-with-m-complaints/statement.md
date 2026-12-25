The supply of a town is a tree of `n` switch points. Point `1` is the main substation, and every other point `i` is fed by point `parent[i]`. Switching a point off cuts the supply of that point and of everything fed through it.

Today complaints came from `k` different points. The board believes a fault lies under some switch that covers **at least `m` of these complaint points**. To disturb as few homes as possible, **find the covering point that is deepest**, that is, the farthest from point `1` in number of lines. If several are equally deep, take the smallest number. A point covers itself.

Answer each day's list on its own. Write the function `deepestSwitch(n, parent, days)` (in Python and C: `deepest_switch`) that returns one point per day.
