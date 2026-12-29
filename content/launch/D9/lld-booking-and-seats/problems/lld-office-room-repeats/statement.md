**Write the classes `Once`, `Every` and `RoomBooker`** for an office that books its meeting rooms for one day or for many days in one go.

The interface `Repeat` is given. Its one method `days(first)` returns the days of a booking that starts on day `first`, in growing order. The program has a repeat of its own, `Rota`. The list belongs to the repeat: `Rota` fills the same list again at its next use.

- `Once()`: only the day `first`.
- `Every(gap, times)`: `times` days, each `gap` days after the one before; the first is `first`.
- `RoomBooker()` starts without rooms.
  - `addRoom(room)`: true, or false when that name is already there.
  - `book(room, repeat, first, start, end)`: books the room from minute `start` up to minute `end` on **every** day of the repeat. Returns the booking's number: `1`, `2`, `3` and so on. If the room is unknown, or is taken on even one of the days, nothing at all is booked and the answer is `0`. A refused call uses up no number.
  - `skipDay(number, day)`: takes one day out of a booking and frees the room on it. False when there is no such booking or it does not have that day (any more).
  - `cancel(number)`: takes out all days the booking still has and returns how many. `0` when there are none, or no such booking.
  - `busy(room, day)`: a list of texts `start-end#number`, ordered by `start`. Empty for an unknown room.
  - `free(day, start, end)`: the names of the rooms that are free for the whole time, in the order of adding.

A booking that ends at `600` and one that starts at `600` do not clash.

In Python the methods are `add_room` and `skip_day`; the others keep their names.
