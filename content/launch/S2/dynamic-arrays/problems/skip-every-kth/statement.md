It is shelf day at the school library. After the holidays, `n` returned books lie in one row on Meena ma'am's desk. Each book has a code.

Some books are worn out, and Meena ma'am has a simple rule. She counts the books from the left, starting at 1. **Every k-th book** (the `k`-th, the `2k`-th, the `3k`-th, ...) goes to the repair room. Every other book goes back to the shelf, in the same order as on the desk.

**Which books go back to the shelf?**

Write the function `skipEveryKth(v, k)`. It gets the list of book codes and `k`. It returns a **new list** with the books that stay. It does not change `v`.

Print how many books go back, and then their codes.

- Positions are counted from 1: the first book is at position 1.
- If `k = 1`, every book goes to repair. Print 0 and then an empty line.
- If `k` is bigger than `n`, no book goes to repair.
