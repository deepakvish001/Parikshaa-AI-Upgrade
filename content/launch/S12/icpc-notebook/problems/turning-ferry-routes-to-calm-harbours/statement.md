`n` islands are joined by `m` one-way ferry routes. Route `j` currently runs from island `u` to island `v`, and turning it to run from `v` to `u` costs `c`. Each route may be turned at most once or left as it is.

After the choice, let `out` be the number of routes leaving island `i` and `in` the number arriving. Ferries pile up there, and the island pays `w[i] · (out − in)²`.

**Find the smallest possible total of turning costs plus island payments.**

Write the function `leastBill(n, w, routes)` (in Python and C: `least_bill`) that returns this total.
