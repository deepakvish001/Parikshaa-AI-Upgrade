Write the class `Room` for rooms `1` to `200`, with never two objects for one room.

- A **private** constructor.
- `static Room of(int number)`: the room's object. The first call for a number makes it, later calls return **the same object**. Outside `1..200` return `null` and make nothing.
- `int knock()`: count one more knock and return how many this room has had.
- `int serial()`: `1` for the room object made first, `2` for the second, and so on.
- `static int made()`: how many room objects exist.

The program runs `q` commands:
- `knock R` prints `SERIAL KNOCKS` for room `R`, or `no room`;
- `same A B` prints `yes` if `Room.of(A) == Room.of(B)` and both are not `null`, else `no`; it calls `of(A)` first, then `of(B)`;
- `made` prints `Room.made()`.
