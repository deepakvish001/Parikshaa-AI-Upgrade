The hostel desk has a key board with hooks `1` to `n`. In the morning the key of room `i` hangs on hook `i`.

During the day there are `q` entries.

- `1 x`: the student of room `x` **takes** key `x` from whatever hook it is on. That hook becomes empty.
- `2 x`: the student of room `x` **returns** the key. The guard does not read numbers: he hangs it on the **empty hook with the smallest number**.

**For every return, print the hook the key goes to. After all entries, print how many keys are hanging on a hook that is not their own.** Keys that are still with students are not counted.

Write the function `keyBoard(n, q, kind, room)` (in Python and C: `key_board`).
