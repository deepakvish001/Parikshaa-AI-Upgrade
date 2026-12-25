A wholesale shop keeps the number of soap bars on its shelf in an `unsigned int`, `have`. Each order is an `int`, `order`. A positive order takes bars away. A negative order is a return and puts `-order` bars back.

**Write two functions.**
- `compare_order(have, order)` returns `-1` if `order` is smaller than `have`, `0` if they are equal and `1` if it is larger. Compare the true values: a return is smaller than any stock that is zero or more.
- `after_order(have, order)` returns, as a `long long`, the true value of `have - order`. It may be negative.

The program around them does this for every order: if the result is negative the order is refused (`NO` and the number of missing bars). If it is more than `4000000000` the return is refused (`FULL` and the old stock). Otherwise the stock becomes the result (`OK` and the new stock).
