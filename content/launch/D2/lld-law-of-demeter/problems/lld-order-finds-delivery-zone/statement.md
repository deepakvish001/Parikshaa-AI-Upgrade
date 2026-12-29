**Clean up `Order` and its helpers**, so that an order knows its delivery zone for any buyer and any home.

In your editor an order walks from the customer to the home to the city to read the zone. Now there are buyers who are not customers, and homes that lie in no city. The order must also be shippable.

The interface `Zoned` is given. It has one method, `zone()`: a number from `1` to `9`, or `0` when there is no zone.

- `City(zone)` is a `Zoned`; `setZone(zone)` gives it a new zone.
- `CityHome(city)` is a `Zoned`: it always has the zone its city has **now**.
- `Customer()` is a `Zoned` and starts with no home, so with zone `0`.
  - `moveTo(home)` gives the customer a new home, any `Zoned`. From then on the customer has the zone of that home.
- `Order(buyer, price)`: `buyer` is any `Zoned`.
  - `zone()` returns the zone the buyer has **now**. After shipping it returns the zone of the moment of shipping, for ever.
  - `fee()` returns `-1` when `zone()` is `0`; else `0` when `price` is at least `1000` and the zone is `1` or `2`; else `30` times the zone.
  - `ship()` ships the order and returns true. It returns false and changes nothing when the zone is `0` or the order was shipped before.

The program has two `Zoned` classes of its own: `Village`, a home without a city, and `Counter`, a buyer without a home.

In Python the methods are `set_zone` and `move_to`.
