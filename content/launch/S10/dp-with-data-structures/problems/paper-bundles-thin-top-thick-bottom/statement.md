A binder has `n` sheets of paper in a fixed order. Sheet `i` has thickness `t[i]`.

He cuts the row into bundles. Each bundle is a group of neighbouring sheets, and every sheet is in exactly one bundle. A bundle is accepted only if all of these hold:

- it has **at least two** sheets;
- no sheet in it is thinner than its **first** sheet;
- no sheet in it is thicker than its **last** sheet.

**Count the ways to cut all the sheets into accepted bundles,** modulo `1000000007`.

Write the function `countBindings(n, t)` (in Python and C: `count_bindings`) that returns it.
