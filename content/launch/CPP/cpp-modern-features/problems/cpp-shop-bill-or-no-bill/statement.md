A shop has a price list of `n` items. A price can be `0` (free), and it can be negative: a coupon takes money off. A customer brings a basket of item names, and a name may repeat.

**Write `optional<int> billTotal(const map<string, int>& prices, const vector<string>& basket)`.** If **every** name in the basket is on the price list, return the sum of their prices. If even one name is missing, return an empty `optional`: there is no bill.

An empty basket has a bill of `0`. A bill may be zero or negative, and it is still a bill.

`main` is written for you. It prints `total` and the number, or `no bill`.
