Write a bill class that can be added and compared with operators.

**Write the class `Bill`:**

- `Bill()` makes an empty bill.
- `put(name, qty)` adds `qty` of the item `name` to this bill.
- `a + b` gives a **new** bill that has the items of both, adding quantities of the same name. `a` and `b` must not change, not even later when the new bill changes. Adding a bill to anything that is not a bill must raise `TypeError`.
- `a == b` is `True` when both bills have the same names with the same quantities, in any order of entry.
- `str(a)` is `name x qty` for every item, names in alphabetical order, joined with `, `. An empty bill is `empty`.

The program keeps `k` bills, all empty at the start. They are numbered from 1. It runs `q` commands:

- `put i name qty`: calls `bills[i].put(name, qty)` and prints `ok`.
- `add i j t`: runs `bills[t] = bills[i] + bills[j]` and prints `bills[t]`. The three numbers may be equal.
- `show i`: prints `bills[i]`.
- `same i j`: prints `yes` or `no` for `bills[i] == bills[j]`.
- `plus i x`: tries `bills[i] + x` with a number `x`. It prints `cannot` for `TypeError`, or else `added`.
