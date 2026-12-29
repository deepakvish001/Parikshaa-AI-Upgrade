Write the classes `OrderKey` and `OrderBook` for sweet shop orders. An order is known by **customer name and delivery day**, and the day can be changed later on the same `OrderKey` object.

`OrderKey(String name, int day)` has `int day()` and `void setDay(int day)`; two keys are equal when name and day are equal. `OrderBook` stores an amount per key in a `HashMap`:
- `boolean add(OrderKey key, int amount)`: `false` if an equal key is booked; else store and return `true`.
- `boolean move(OrderKey key, int day)`: `key` was stored earlier. Change its day to `day` so that the order **can still be found**. If another order of the same name has that day, change nothing and return `false`. Moving to its own day returns `true`.
- `int amountOf(OrderKey key)`: the amount for an equal key, or `-1`.

The program keeps the keys of successful bookings and numbers them `1, 2, 3, ...`.
