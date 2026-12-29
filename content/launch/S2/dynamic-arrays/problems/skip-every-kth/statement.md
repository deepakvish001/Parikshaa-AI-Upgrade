You get `n` book codes in a row and a number `k`. **Every k-th book** (the `k`-th, the `2k`-th, the `3k`-th, ...), counting from the left starting at 1, goes to repair. All other books go back to the shelf in the same order.

**Which books go back to the shelf?**

Write the function `skipEveryKth(v, k)`. It gets the list of book codes and `k`. It returns a **new list** with the books that stay. It does not change `v`.

Print how many books go back, and then their codes.

- Positions are counted from 1: the first book is at position 1.
- If `k = 1`, every book goes to repair. Print 0 and then an empty line.
- If `k` is bigger than `n`, no book goes to repair.
