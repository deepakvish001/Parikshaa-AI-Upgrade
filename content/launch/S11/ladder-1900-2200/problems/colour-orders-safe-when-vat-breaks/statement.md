A dye workshop uses `k` pigments, numbered `1` to `k`. It has `n` vats, and each vat holds a fixed blend of some pigments. A vat is written as a number: bit `j-1` of it is 1 if the vat contains pigment `j`.

A **colour order** is a non-empty set of pigments. To make it, the dyer pours some whole vats together. She may use only vats with no pigment outside the order, and together they must contain every pigment of the order.

One vat may break in the night. An order is **safe** if it can still be made, no matter which single vat breaks.

**Count the safe orders.** Two vats with the same blend are two different vats.

Write the function `safeOrders(k, vats)` (in Python and C: `safe_orders`) that returns the count.
