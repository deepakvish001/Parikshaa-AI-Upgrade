Keep order counts per dish and give the most and least ordered dish, all in constant time.

Each dish has a number. Only dishes with at least one open order are **on the board**.

- `order(dish)`: the dish gets one more order. Return its new count.
- `cancel(dish)`: the dish loses one order, if it has any. Return its new count.
- `drop(dish)`: remove all its orders. Return how many it had.
- `hottest()`: the dish with the most orders.
- `coldest()`: the dish on the board with the fewest orders.

If several dishes have that count, both `hottest` and `coldest` return the one whose count **changed to this value most recently**. Both return `0` when the board is empty. A call that changes nothing does not count as a change.

**Write the class `DishBoard`** with the constructor `DishBoard()` and these five methods. Every call must take **constant time**: it may not look through the dishes or the counts. Python uses the same names. In C the constructor is `board_new` and `drop` is named `drop_dish`.
