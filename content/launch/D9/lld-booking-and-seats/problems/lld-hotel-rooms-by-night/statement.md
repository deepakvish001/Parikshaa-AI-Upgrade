**Write the class `Hotel`**, which sells rooms by type and by night, never more than it has, and lets a guest change the dates.

The interface `Tariff` is given: `nightPrice(base, day)` is the price of the night `day` in a room with the base price `base`. The program has its own tariffs.

A stay `arrive leave` covers the nights `arrive` to `leave - 1`. Rooms of one type are alike and get their numbers only at the desk, so only the count for each night matters.

- `Hotel(tariff)`: a hotel without rooms.
- `addType(type, rooms, base)`: returns true, or false and changes nothing when the name is known.
- `setTariff(tariff)`: prices agreed from now on come from this tariff.
- `free(type, arrive, leave)`: the smallest number of free rooms among the nights of the stay; `0` for an unknown type.
- `book(type, arrive, leave)`: returns the booking's number: 1, 2, 3, … It returns `0` when the type is unknown or a night is full, and then uses up no number.
- `change(number, arrive, leave)`: moves the booking to new dates, in the same type, and returns true. **The nights it already holds are not in its own way.** When another night is full it returns false, and the booking stays just as it was.
- `cancel(number)`: gives the nights back and returns true.
- `prices(number)`: a new list with the agreed price of each night, in the order of the days. It is empty for an unknown or cancelled booking.

`change` and `cancel` return false for an unknown or cancelled booking.

**A price is agreed when the night comes into the booking.** After a change, a night that is in both the old and the new dates keeps its price. Every other night gets the price of the present tariff, even if the booking had it some time before.

The program changes the lists it gets from `prices`. The booking must not notice.

In Python the methods are `night_price`, `add_type` and `set_tariff`.
