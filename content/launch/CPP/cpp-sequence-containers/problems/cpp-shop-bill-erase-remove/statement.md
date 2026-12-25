A kirana shop keeps the current bill as a `vector<int>` of prices, one for each item, in the order they were put on the counter.

**Write two functions.**
- `int cancelPrice(vector<int>& bill, int p)` removes every item whose price is exactly `p`.
- `int dropCheaper(vector<int>& bill, int m)` removes every item whose price is **less than** `m`.

Both keep the other items in their order, make the vector shorter, and return how many items were removed.

The program around them adds items and calls them. After each call it prints the number removed, the items left, their total and the last item. At the end it prints the whole bill.
