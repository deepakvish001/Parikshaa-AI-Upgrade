Write `optional<int> billTotal(const map<string, int>& prices, const vector<string>& basket)`: the bill for a basket of item names on a price list of `n` items.

- If **every** name in the basket is on the price list, return the sum of their prices. A name may repeat.
- If even one name is missing, return an empty `optional`: there is no bill.
- An empty basket has a bill of `0`.
- A price can be `0` (free) or negative (a coupon takes money off). A bill may be zero or negative, and it is still a bill.

`main` is written. It prints `total` and the number, or `no bill`.
