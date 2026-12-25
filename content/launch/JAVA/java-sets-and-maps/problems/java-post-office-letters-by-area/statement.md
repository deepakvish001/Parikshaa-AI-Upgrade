A post office has two sorting counters. At each counter, letters are kept in pigeon holes by area name. A hole appears only when a letter goes into it.

**Write the class `PigeonHoles`.**
- `void put(String area, int id)` adds the letter `id` at the end of the hole of `area`.
- `List<Integer> show(String area)` returns a **new** `ArrayList` with the letters of that area, in the order they were put. It is empty if there are none.
- `List<Integer> take(String area)` returns the letters in the same way and removes the hole.
- `int areas()` returns how many areas hold at least one letter.

The program around the class is written for you. It makes one object for each counter. It may change a list that `show` or `take` gave it, and that must not change the holes.
