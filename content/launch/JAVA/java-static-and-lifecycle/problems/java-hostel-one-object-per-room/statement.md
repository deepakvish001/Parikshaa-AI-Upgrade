A hostel has rooms numbered `1` to `200`. The warden keeps a register for a room only after somebody knocks on its door for the first time, and there must never be two registers for one room.

**Write the class `Room`** with:

- a **private** constructor;
- `static Room of(int number)`: returns the object of that room. The first call for a number makes the object, every later call returns **the same object**. For a number outside `1..200` it returns `null` and makes nothing;
- `int knock()`: counts one more knock on this room and returns how many this room has had;
- `int serial()`: `1` for the room object made first, `2` for the second one, and so on;
- `static int made()`: how many room objects exist.

The program around the class is written for you. It runs `q` commands:

- `knock R` prints `SERIAL KNOCKS` for room `R`, or `no room`;
- `same A B` prints `yes` if `Room.of(A) == Room.of(B)` and both are not `null`, else `no`. It calls `of(A)` first, then `of(B)`;
- `made` prints `Room.made()`.
