Count the ways to cut a row of `n` sheets into accepted bundles.

Sheet `i` has thickness `t[i]`. Each bundle is a group of neighbouring sheets, and every sheet is in exactly one bundle. A bundle is accepted only if:

- it has **at least two** sheets;
- no sheet in it is thinner than its **first** sheet;
- no sheet in it is thicker than its **last** sheet.

**Count the ways to cut all the sheets into accepted bundles**, modulo `1000000007`.

Write the function `countBindings(n, t)` (in Python and C: `count_bindings`) that returns it.
