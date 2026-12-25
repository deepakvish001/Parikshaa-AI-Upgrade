A lottery printer makes a long roll with `n` numbers, `a[1]` to `a[n]`, in order. A **strip** is made by choosing one or more positions of the roll and reading their numbers from left to right. The positions need not be next to each other.

A strip is **lucky** if every two neighbouring numbers in the strip differ by at least `D`.

**Count the different lucky strips.** Strips are compared as number lists: two strips that read the same are one strip, even if they use different positions. Print the count modulo `1000000007`.

Write the function `countStrips(n, D, a)` (in Python and C: `count_strips`) that returns it.
