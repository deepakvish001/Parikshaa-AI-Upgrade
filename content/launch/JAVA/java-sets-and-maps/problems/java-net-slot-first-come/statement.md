Write the class `SlotBook` for practice net slots, where **the first player to book a slot keeps it** until it is cancelled.

- `String book(int slot, String name)`: book for `name` if free, and return the name that holds the slot after the call.
- `String who(int slot)`: the holder, or `free`.
- `boolean cancel(int slot)`: free the slot; `true` if somebody held it, else `false`.
- `int taken()`: how many slots are held now.

The program makes one book per ground, for two grounds.
