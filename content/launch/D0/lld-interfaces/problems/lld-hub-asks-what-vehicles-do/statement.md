**Write the classes `Bus`, `Truck`, `Van` and `Hub`.** The hub gives people, goods and power to vehicles, and asks each vehicle only for what it can do.

Every vehicle is a `Vehicle` with `name()`. Beside it a vehicle may have any of three capabilities, each an interface of its own. Each method takes what it can and returns **how much it took**, from 0 up to what was offered:

- `Seats`: `board(people)`
- `Cargo`: `load(kilos)`
- `Charges`: `charge(units)`

Your vehicles:

- `Bus(name, seats)` has `Seats`. It takes people while seats are free.
- `Truck(name, kilos)` has `Cargo`. It takes goods until `kilos` in all are on it.
- `Van(name, places, units)` has all three. **People and goods share the places**: one place holds one person or up to 20 kilos. Each `load` begins with a fresh place, and a place once begun is used up. `charge` takes power until `units` in all were taken.

`Hub()` starts empty:

- `arrive(vehicle)`: returns true, or false when a vehicle of this name is already here.
- `leave(name)`: true when it was here and is gone now, else false. If it arrives again, it stands at the end.
- `seatPeople(n)`, `loadGoods(n)`, `givePower(n)`: offer `n` to the vehicles that have the capability, in the order of arrival. Each one is asked once and is offered all that is still left. **When nothing is left, no further vehicle is asked.** Returns what is left over.
- `whoCan(what)`: `what` is `board`, `load` or `charge`. Returns the names of the vehicles with this capability, in the order of arrival, also when they are full.

The program has vehicles of its own, with other sets of capabilities. In JavaScript a vehicle has a capability when it has its method.

In Python the methods are `seat_people`, `load_goods`, `give_power` and `who_can`.
