Count the different subsequences in which neighbouring numbers differ by at least `D`.

- A roll has `n` numbers `a[1]` to `a[n]`.
- A **strip** takes one or more positions and reads their numbers from left to right. The positions need not be next to each other.
- A strip is **lucky** if every two neighbouring numbers in it differ by at least `D`.

**Count the different lucky strips.** Strips are compared as number lists: two that read the same are one strip. Print the count modulo `1000000007`.

Write the function `countStrips(n, D, a)` (in Python and C: `count_strips`) that returns it.
