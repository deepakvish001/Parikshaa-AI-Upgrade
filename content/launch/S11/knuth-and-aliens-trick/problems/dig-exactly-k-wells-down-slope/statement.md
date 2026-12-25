`n` fields lie along a straight sloping road. Field `i` is `x[i]` metres below the hilltop, and `x[i]` grows strictly along the list. Field `i` needs `w[i]` separate hoses of its own.

You must dig **exactly `k` wells**. A well can be dug only beside a field; digging beside field `i` costs `d[i]`. Water only flows **downhill**: a field's hoses must start at one well at the same place or higher up (an earlier or the same field in the list). Each hose costs `1` per metre, and hoses are never shared.

**Find the smallest total cost** of digging and hoses.

Write the function `cheapestWells(n, k, x, w, d)` (in Python and C: `cheapest_wells`) that returns it.
