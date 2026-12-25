A cricket club books its practice nets by slot number. There are two grounds, and each ground has its own booking book. **The first player to book a slot keeps it** until that slot is cancelled.

**Write the class `SlotBook`** with four methods:

- `String book(int slot, String name)` books the slot for `name` if it is free, and returns the name that holds the slot after the call.
- `String who(int slot)` returns the holder of the slot, or `free` if nobody holds it.
- `boolean cancel(int slot)` frees the slot. It returns `true` if somebody held it, else `false`.
- `int taken()` returns how many slots are held now.

The program around the class is written for you: it makes one book per ground and prints the answers.
