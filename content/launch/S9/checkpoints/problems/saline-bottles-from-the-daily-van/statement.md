**Find the smallest total money that covers the need of every day.** If it cannot be done, the answer is `-1`.

- There are `n` days. On day `i` the wards need `need[i]` bottles.
- On day `i` a van offers at most `stock[i]` bottles at `price[i]` rupees each. You may buy any number from `0` to `stock[i]`.
- Bought bottles that are not used stay good for any later day. The store is empty before day `1`.
- A van's bottles cannot be bought after its day, and a later van's bottles cannot be used earlier.

Write the function `cheapestSupply(n, need, stock, price)` (in Python and C: `cheapest_supply`).
