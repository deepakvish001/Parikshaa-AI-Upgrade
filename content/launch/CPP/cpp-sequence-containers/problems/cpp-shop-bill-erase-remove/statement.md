Write two functions on a bill, a `vector<int>` of prices in the order the items were put on the counter.

- `int cancelPrice(vector<int>& bill, int p)`: remove every item whose price is exactly `p`.
- `int dropCheaper(vector<int>& bill, int m)`: remove every item whose price is **less than** `m`.

Both keep the other items in order, make the vector shorter, and return how many items were removed.

The program adds items and calls them. After each call it prints the number removed, the items left, their total and the last item. At the end it prints the whole bill.
