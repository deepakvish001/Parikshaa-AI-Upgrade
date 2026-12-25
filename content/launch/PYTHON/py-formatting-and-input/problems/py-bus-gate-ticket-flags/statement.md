A special bus takes fans to a cricket match. At the gate, a machine writes two flags for every rider, as text: `ticket` (`1` if the rider has one) and `child` (`1` if the rider is a child). Each flag is `1` or `0`.

**Write the function `gate_report(rows)`.** `rows` is a list of pairs `(ticket, child)`, and both items are strings. Return three things:

1. the number of riders with a ticket;
2. the total fine: a grown-up without a ticket pays `50`, a child without a ticket pays `20`;
3. a string with one letter per rider, in order: `O` for a rider with a ticket, `X` for one without.

The program reads the flags and prints what you return.
