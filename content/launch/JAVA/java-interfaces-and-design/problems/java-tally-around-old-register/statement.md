Write `TallyRegister`, which counts the roll numbers offered to an existing `Register`.

`Register` is written and cannot change: `boolean add(int roll)` (false if already there), `int addAll(int[] rolls)` (returns how many were added), `boolean remove(int roll)` (false if not there) and `int size()`. Its `addAll` calls `add`.

`new TallyRegister(old)` works on **that same** register object, which may already hold rolls. It has `add`, `addAll`, `remove` and `size`, with the same meaning, and `int tries()`: the number of rolls offered to `add` and `addAll` through this object, accepted or not.

After every command the program also prints `old.size()`.
