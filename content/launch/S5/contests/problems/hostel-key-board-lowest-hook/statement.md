Simulate a key board where a returned key goes on the lowest empty hook.

Hooks are `1` to `n`, and at the start the key of room `i` hangs on hook `i`. There are `q` entries:

- `1 x`: room `x` **takes** key `x` from whatever hook it is on; that hook becomes empty.
- `2 x`: room `x` **returns** the key; it is hung on the **empty hook with the smallest number**.

**For every return, give the hook the key goes to. After all entries, give how many keys hang on a hook that is not their own.** Keys still with students are not counted.

Write the function `keyBoard(n, q, kind, room)` (in Python and C: `key_board`).
