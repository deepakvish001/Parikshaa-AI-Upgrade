A satellite workshop has `n` solar panels. Panel `i` is `h_i` units tall. All `n` panels are bolted side by side in one row, in some order. Every panel is a different object, even when two have the same height.

Each pair of neighbouring panels shares a joint. The joint needs a strip of sealant as long as the **shorter** of the two panels.

The workshop wants to use at least `K` units of sealant in total.

**Count the orders of the `n` panels for which the total sealant is at least `K`.** Print the count modulo `998244353`.

Two orders are different if some position holds a different panel. A row and its mirror image are two orders.

Write the function `countRows(n, K, h)` (in Python and C: `count_rows`) that returns this count.
