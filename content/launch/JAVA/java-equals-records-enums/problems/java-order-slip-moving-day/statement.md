A sweet shop near a cricket ground books match-day orders. An order is known by the **customer name and the delivery day**. The day can be changed later, on the same `OrderKey` object.

**Write the classes `OrderKey` and `OrderBook`.** `OrderKey(String name, int day)` has `int day()` and `void setDay(int day)`, and two keys are equal when both name and day are equal. `OrderBook` stores an amount for each key in a `HashMap`:

- `boolean add(OrderKey key, int amount)`: if an equal key is already booked, returns `false`; else stores it and returns `true`.
- `boolean move(OrderKey key, int day)`: `key` is an object that was stored earlier. Change its day to `day` so that the order **can still be found**. If another order of the same name already has that day, change nothing and return `false`. Moving to its own day returns `true`.
- `int amountOf(OrderKey key)`: the amount booked for an equal key, or `-1`.

The program keeps the key objects of successful bookings and numbers them `1, 2, 3, ...`.
