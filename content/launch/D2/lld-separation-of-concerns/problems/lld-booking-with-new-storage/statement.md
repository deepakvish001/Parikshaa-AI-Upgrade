**Split the old booking script into domain, storage and output**, so that the storage can be replaced without touching the rules.

The old script is in your part of the starter: one class with its own list, which also builds the lines.

Given are `Booking(id, room, start, end)` with whole hours, and two interfaces:

- `BookingStore`: `add(booking)`, `remove(id)` and `all()`. `all()` returns a list of the bookings **in any order**; changing that list never changes the store.
- `Output`: `line(text)` writes one line.

Write:

- `MemoryStore()`, a `BookingStore` that starts empty. Removing an unknown id does nothing.
- `BookingDesk(store)`, the rules. It returns words and writes nothing. When it refuses, nothing changes. The checks come in the order given here.
  - `book(id, room, start, end)`: `bad-time` when `start` is not less than `end`, `same-id` when the id is in use in any room, `clash` when the time overlaps a booking of the same room, otherwise `booked`. A booking may start at the hour in which another ends.
  - `move(id, start, end)`: gives a booking a new time in its room: `unknown`, `bad-time`, `clash`, otherwise `moved`. Its own old time is no clash.
  - `cancel(id)`: `unknown` or `cancelled`.
  - `day(room)`: the bookings of the room, sorted by `start`.
- `BookingScreen(desk, output)`: `book`, `move` and `cancel` take the same values as in the desk, ask it once and write one line, `g1 booked`: the id and the word. `day(room)` writes a line `hall 9-11 g1` for each booking, or `hall free` when there is none. All lines go through `output`.

The program brings a second store, `RowStore`. It keeps rows of text, makes new `Booking` objects at every `all()` and gives them in another order. Two desks may work on one store at the same time, so a desk keeps no bookings itself.
