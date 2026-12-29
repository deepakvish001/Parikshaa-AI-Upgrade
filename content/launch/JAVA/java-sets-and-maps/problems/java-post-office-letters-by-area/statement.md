Write the class `PigeonHoles`, which keeps letters by area name. A hole appears only when a letter goes into it.

- `void put(String area, int id)`: add letter `id` at the end of the area's hole.
- `List<Integer> show(String area)`: a **new** `ArrayList` with the area's letters in the order put; empty if none.
- `List<Integer> take(String area)`: return the letters the same way and remove the hole.
- `int areas()`: how many areas hold at least one letter.

The program makes one object per counter (two counters). It may change a list `show` or `take` gave it, and that must not change the holes.
