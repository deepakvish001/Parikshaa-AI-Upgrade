Write the class `Bill`, which takes items off a shelf one line at a time and **puts every piece back if it ends without being paid**. There are `n` kinds of items, with `stock[i]` pieces of item `i`.

- `Bill(std::vector<int>& stock)`: an empty bill on this stock.
- `void take(int item, int qty)`: remove `qty` pieces from `stock[item]`. If fewer are there, throw `std::runtime_error` and change nothing.
- `void pay()`: everything taken so far stays taken.
- A `Bill` destroyed without `pay()` returns its pieces to the stock.

Two bills can be open at the same time. A bill may end by an exception, from `take` or from the program itself.
