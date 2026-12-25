A hostel store has `stock` blankets. Students ask for some, and the warden's program must refuse a wrong request without stopping.

**Write two functions.**

`int giveBlankets(int stock, int ask)` returns the blankets left after giving `ask` of them. It throws:
- `std::invalid_argument` with the message `count must be positive`, when `ask` is 0 or less;
- otherwise `std::out_of_range` with the message `only S left` (`S` is the stock), when `ask` is more than `stock`.

`std::string serve(int& stock, int ask)` calls `giveBlankets`. On success it stores the new stock and returns `left S`. If an exception comes, it **catches it by const reference**, keeps the stock as it was, and returns `refused: ` followed by the exception's message.

A request of type `1` uses `serve`. A request of type `2` is a check: the program calls your `giveBlankets` itself, prints which kind of exception came, and never changes the stock.
