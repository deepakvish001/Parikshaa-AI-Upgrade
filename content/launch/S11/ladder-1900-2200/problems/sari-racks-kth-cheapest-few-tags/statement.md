A showroom has `m` racks. The saris on each rack hang in order of price, cheapest first (equal prices may repeat). Rack `i` holds `size[i]` saris. The price tags are turned inwards: to learn a price, you must pick up a tag.

`ask(i, j)` returns the price of the `j`-th sari on rack `i` (both counted from `1`, `1 ≤ j ≤ size[i]`). **You may call it at most `2500` times in all**, even if you ask the same tag twice.

**Find the price of the `k`-th cheapest sari among all the racks together.** Equal prices count separately.

Write the function `findPrice(m, k, size)` (in Python and C: `find_price`) that returns that price. `size[0]` is the size of rack 1.
