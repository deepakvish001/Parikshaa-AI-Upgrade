**Write a class `Links` that gives short codes to a power company's bills and opens them again.** The codes are printed on paper, so an old one must never lead to a new bill.

The program makes one `Links(draw, length)`. `draw(n)` returns the next random code of `n` characters; each call moves on, so call it only when you need a code. `now` is in seconds and never goes back.

- `create(now, request, target, life, name)` returns the new link's code. The link opens from `now` until just before `now + life`.
- `open(now, typed)` returns the link's target if it is open, `"gone"` if its code was given but its time is over, and `"unknown"` if that code was never given.

**Clean form.** The clean form of a text has all letters made capital, then `O` turned into `0`, and `I` and `L` into `1`. Codes are kept and returned in clean form, and `typed` means its clean form. What `draw` returns is already clean.

**When `name` is `None`,** draw a code of the present length, which starts as `length`. If that code was ever given, the draw failed: draw again. After 3 failed draws in a row, the present length grows by 1, the count goes back to 0, and drawing goes on. Every `create` starts its count at 0, but the new length stays for all later calls.

**When `name` is a text,** its clean form is the code. Nothing is drawn, and the present length stays, however long the name is. If that code was ever given, return `None`: the name is refused.

**Given** means given to any link, drawn or named, open or over. Two different requests never share a link, even for the same target.

**Repeats.** The billing job may send a request again. If `request` was seen before, only return the same answer as the first time, also when that was `None` or when the link is over. Make no link, draw nothing, and do not lengthen the old link's life. Ignore the other values then.

**In Java, C++ and JavaScript.**

- For `None`, both as `name` and as the answer of `create`, Java and JavaScript have `null`. C++ has `nullopt`: `name` and the answer are `optional<string>`.
- `draw` is a function in C++ and JavaScript: call `draw(n)`. Java gives you a `Source`: call `source.draw(n)`.
- C++: keep `draw` as a field of your class, not as a reference. It goes on from where it was.
