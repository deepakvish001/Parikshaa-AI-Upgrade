`n` fields lie along a sloping road. Field `i` is `x[i]` metres below the hilltop, with `x[i]` strictly growing. Field `i` needs `w[i]` separate hoses.

Dig **exactly `k` wells**, each beside a field; digging beside field `i` costs `d[i]`. Water only flows **downhill**: a field's hoses start at one well at the same place or higher up (an earlier or the same field). Each hose costs `1` per metre, and hoses are never shared.

**Find the smallest total cost** of digging and hoses.

Write the function `cheapestWells(n, k, x, w, d)` (in Python and C: `cheapest_wells`) that returns it.
