`n` solar panels, panel `i` of height `h_i`, are placed side by side in one row in some order. Every panel is a different object, even with the same height.

Each pair of neighbours has a joint, which needs a sealant strip as long as the **shorter** of the two panels.

**Count the orders of the `n` panels for which the total sealant is at least `K`**, modulo `998244353`.

Two orders are different if some position holds a different panel. A row and its mirror image are two orders.

Write the function `countRows(n, K, h)` (in Python and C: `count_rows`) that returns this count.
