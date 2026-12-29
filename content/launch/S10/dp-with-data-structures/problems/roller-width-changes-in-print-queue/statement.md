Accept some orders so that the money earned minus the roller cost is as large as possible.

- `n` orders wait in a line. Order `i` needs paper of width `h[i]` and earns `w[i]` rupees.
- You accept at least one order and print the accepted ones **in line order**.
- The roller must be set to each order's width. Between two accepted orders printed one after the other, widening costs `U` rupees per millimetre and narrowing costs `D` per millimetre.
- Setting the roller for the first accepted order is free.

**Find the largest total: money earned minus money spent on the roller.**

Write the function `bestEarning(n, U, D, h, w)` (in Python and C: `best_earning`) that returns this number.
