A shelf holds packet codes in one row, with places counted **from the left, starting at 1**. Do `q` operations on it and **print the codes from left to right**.

- `I p x`: a new packet with code `x` is put in **so that it becomes packet number `p`**. Packets from place `p` on move one place right.
- `D p`: **packet number `p` is removed**. Packets after it move one place left.
- `R`: the whole row is **reversed**.

Keep the shelf in **one array with room for `n + q` packets** and a counter `size`: boxes `0` to `size - 1` are the shelf. Write three functions: `insertAt(a, size, p, x)` and `deleteAt(a, size, p)` change `a` in place and **return the new size**; `reverseShelf(a, size)` reverses the first `size` boxes. The surrounding program reads the jobs, calls your functions, and prints the first `size` boxes with single spaces.

Every operation is valid: `I` has `1 ≤ p ≤ size + 1`, and `D` has `1 ≤ p ≤ size`. If the shelf becomes empty, print an empty line.
