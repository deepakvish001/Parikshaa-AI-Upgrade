A library has a text for each of two shelves, A and B. A **book code** is exactly two capital letters followed by three digits, such as `CS101`, with no letter or digit just before or just after it.

**Write the class `CodeScanner`.** `new CodeScanner(text)` keeps its own position in the text, starting at `0`.

- `next()` finds the first code that **starts at or after** the position. It returns `[code, start]`, where `start` is the index of its first character, and moves the position just past the code. If there is none, it returns `null` and the position goes back to `0`.
- `seek(p)` sets the position to `p`. Whether a code is real is always judged by the **whole** text, even next to `p`.

The program makes one scanner for each shelf and mixes their calls.
