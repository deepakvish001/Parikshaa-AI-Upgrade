A post office cabinet stores the parcel numbers `1` to `n` in a tree of drawers. There is one top drawer. Every drawer holds one number and may have a **left** drawer and a **right** drawer under it. All numbers under the left drawer are smaller than the number above, and all numbers under the right drawer are larger. Such a tree is called a **binary search tree**.

To find a parcel, the clerk starts at the top drawer. If the wanted number is smaller he goes left, if larger he goes right, until he opens it. Yesterday he opened the drawers with numbers `p1, p2, ..., pd` in this order, and `pd` was the parcel he wanted.

**Count the cabinets (trees holding all numbers `1` to `n`) in which the search for `pd` opens exactly these drawers in this order.** Two cabinets differ if some number has a different left or right number under it. Print the count modulo `1000000007`; it is `0` if no cabinet fits.

Write the function `countCabinets(n, path)` (in Python and C: `count_cabinets`) that returns this count.
