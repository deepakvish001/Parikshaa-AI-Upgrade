A hospital store must hand out saline bottles for `n` days. On day `i` the wards need `need[i]` bottles. In the morning of day `i` a supply van comes and offers at most `stock[i]` bottles at `price[i]` rupees each. The store may buy any number of them, from `0` to `stock[i]`, and then hands out that day's bottles.

Bottles that are bought and not used stay good and can be used on any later day. The store is empty before day `1`. Bottles of a van cannot be bought after its day, and bottles of a later van cannot be used earlier.

**Find the smallest total money that covers the need of every day.** If it cannot be done, the answer is `-1`.

Write the function `cheapestSupply(n, need, stock, price)` (in Python and C: `cheapest_supply`).
