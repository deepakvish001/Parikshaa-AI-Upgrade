`n` telecom towers stand in a row along a river, numbered `1` to `n`. At first none are linked. The company gives orders of two kinds:

- `1 l r`: **lay fibre** on the stretch from tower `l` to tower `r`. For every pair of neighbours `i` and `i + 1` with `l ≤ i < r`, a fibre piece is laid between them **unless a fibre piece is already there**. A radio link does not count as fibre.
- `2 a b`: set up a **radio link** between towers `a` and `b`.

Towers linked by fibre or radio, directly or through others, form one network.

**After every order, print how many new fibre pieces that order laid, and how many networks there are now.** A radio order lays `0` pieces.

Write the function `towerOrders(n, orders)` (in Python and C: `tower_orders`).
