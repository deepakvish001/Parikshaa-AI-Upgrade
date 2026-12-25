A shop has `n` items. Each has an old price and a change in rupees, which may be negative. Then a tax of `p` percent is added.

**Write two functions.**
`vector<int> newPrices(const vector<int>& old, const vector<int>& change)` gives, for every item, `old + change`, but **never less than `1`**.
`vector<int> withTax(const vector<int>& prices, int p)` gives every price with `p` percent added, **rounded up** to a whole rupee.

The program prints the result of `newPrices`, and then `withTax` of that result.
