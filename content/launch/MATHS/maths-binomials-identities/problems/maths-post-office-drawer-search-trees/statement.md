**Count the binary search trees holding all numbers `1` to `n` in which the search for `pd` visits exactly `p1, p2, ..., pd` in this order.** Print the count modulo `1000000007`; it is `0` if no tree fits.

The tree is a cabinet of drawers with one top drawer. Every drawer holds one number and may have a **left** and a **right** drawer under it. All numbers under the left drawer are smaller than the number above, and all under the right are larger (a **binary search tree**).

The search starts at the top: smaller goes left, larger goes right, until the wanted drawer is opened. Two trees differ if some number has a different left or right number under it.

Write the function `countCabinets(n, path)` (in Python and C: `count_cabinets`) that returns this count.
