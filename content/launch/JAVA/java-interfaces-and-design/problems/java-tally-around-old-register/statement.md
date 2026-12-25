A hostel warden has a night register of roll numbers. The class `Register` is written and cannot change. It has `boolean add(int roll)` (false if the roll is already there), `int addAll(int[] rolls)` (returns how many were added), `boolean remove(int roll)` (false if it is not there) and `int size()`. Its `addAll` calls `add`.

Some rolls are already in a register when the warden decides to count the tries. **Write the class `TallyRegister`.** `new TallyRegister(old)` works on **that same** register object. It has `add`, `addAll`, `remove` and `size`, with the same meaning, and `int tries()`: the number of rolls offered to `add` and `addAll` through this object, accepted or not.

After every command the program also prints `old.size()`.
