A college chat app shows quoted replies as nested blocks. In the raw message, `(` opens a quote block, `)` closes the latest open one, and lowercase letters are normal text.

The phone screen is small. A message can be shown only if:

- every `(` has its own `)` after it, and every `)` has its own `(` before it;
- at no point are more than `k` blocks open at the same time.

You may delete any characters. The characters that stay keep their order, and matching is decided again on what stays.

**Find the smallest number of characters you must delete so that the message can be shown.**

Write the function `fewestDeletes(s, k)` (in Python and C: `fewest_deletes`).
