A message `s` has `(`, `)` and lowercase letters. `(` opens a quote block and `)` closes the latest open one. **Find the smallest number of characters you must delete so that the message can be shown.**

A message can be shown only if:

- every `(` has its own `)` after it, and every `)` has its own `(` before it;
- at no point are more than `k` blocks open at the same time.

You may delete any characters. Those that stay keep their order, and matching is decided again on what stays.

Write the function `fewestDeletes(s, k)` (in Python and C: `fewest_deletes`).
