A railway station plans a special train by copying the real one, coach for coach. Later bookings on the real train must not change the plan.

**Write the abstract class `Coach`, the classes `Sleeper` and `Chair`, and the function `copyRake`.**

`Coach(cap)` has `cap` seats, none booked. It offers:

- `bool book(int k)`: books `k` more seats if that many are free and returns `true`; otherwise changes nothing and returns `false`.
- `int taken() const`: seats booked.
- `int fare() const`: pure virtual. A `Sleeper` earns `500` a booked seat. A `Chair` earns `300` a booked seat, plus `1000` once if every seat is booked.
- `unique_ptr<Coach> clone() const`: pure virtual; a new coach of the same type with the same bookings.

`copyRake(rake)` takes a `const vector<unique_ptr<Coach>>&` and returns a new vector with a clone of every coach, in order.
