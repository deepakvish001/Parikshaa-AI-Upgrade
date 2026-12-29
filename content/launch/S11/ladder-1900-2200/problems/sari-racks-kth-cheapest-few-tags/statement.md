`m` racks hold saris in order of price, cheapest first (equal prices may repeat), and rack `i` holds `size[i]` saris. **Find the price of the `k`-th cheapest sari among all the racks together.** Equal prices count separately.

- You do not see the prices. `ask(i, j)` returns the price of the `j`-th sari on rack `i` (both counted from `1`, `1 ≤ j ≤ size[i]`).
- **You may call it at most `2500` times in all**, even if you ask for the same sari twice.

Write the function `findPrice(m, k, size)` (in Python and C: `find_price`) that returns that price. `size[0]` is the size of rack 1.
