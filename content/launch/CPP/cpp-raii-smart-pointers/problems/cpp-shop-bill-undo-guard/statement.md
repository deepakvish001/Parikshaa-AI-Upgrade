A shop has `n` kinds of items, and `stock[i]` pieces of item `i`. A bill takes items off the shelf one line at a time. **If the bill ends without being paid, every piece it took must go back.**

**Write the class `Bill`.**

- `Bill(std::vector<int>& stock)`: an empty bill on this stock.
- `void take(int item, int qty)`: removes `qty` pieces from `stock[item]`. If fewer are there, it throws `std::runtime_error` and changes nothing.
- `void pay()`: everything taken so far stays taken.
- When a `Bill` is destroyed without `pay()`, its pieces return to the stock.

Two bills can be open at the same time. The program around the class reads the bills; a bill may end by an exception, from `take` or from the program itself.
