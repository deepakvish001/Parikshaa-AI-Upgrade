Ramesh runs a small kirana shop in Nagpur. On one shelf he keeps masala packets in a single row, and each packet has a code number. He counts the places on the shelf **from the left, starting at 1**.

During the day he does `q` jobs on this shelf, one after another. Each job is one of three:

- `I p x`: a new packet with code `x` is **put in so that it becomes packet number `p`**. The packets from place `p` on move one place to the right.
- `D p`: **packet number `p` is taken away**. The packets after it move one place to the left to close the gap.
- `R`: Ramesh turns the whole row around, so the shelf is **reversed**.

**Print the codes on the shelf, from left to right, after all the jobs.**

Keep the shelf in **one array with room for `n + q` packets** and a counter `size`: boxes `0` to `size - 1` are the shelf. Write three functions: `insertAt(a, size, p, x)` and `deleteAt(a, size, p)` change `a` in place and **return the new size**; `reverseShelf(a, size)` reverses the first `size` boxes. The program around them reads the jobs, calls your functions, and prints the first `size` boxes with single spaces.

Every job is valid: `I` has `1 ≤ p ≤ size + 1`, and `D` has `1 ≤ p ≤ size`. The shelf can become empty; then print an empty line.
