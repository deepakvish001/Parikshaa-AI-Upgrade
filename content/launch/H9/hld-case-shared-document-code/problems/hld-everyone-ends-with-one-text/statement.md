**Write the function `transform` and the classes `Server` and `Phone`, so that a notice typed on several phones at once ends the same on all.**

A change is a tuple `(phone, kind, pos, text)`. `phone` is the number of its phone. Positions count from 0.

- `"ins"` puts `text` before the letter at `pos`, or at the end when `pos` is the length.
- `"del"` removes the letter at `pos`; `text` is `""`.
- `"none"` does nothing; `pos` is 0, `text` is `""`.

**`transform(a, b)`**: two different phones made `a` and `b` on the same text. Return `a` rewritten for the text in which `b` is done. It keeps meaning the same place or letter: `pos` grows by the length of a text that `b` put before it, and shrinks by 1 if `b` removed a letter before it.

- Both insert at the same `pos`: the smaller phone number's text stands first.
- Insert and delete at the same `pos`, say 1 in `xyz`: the insert stays at 1, the delete moves on with its `y`.
- Both delete the same letter: `a` becomes `"none"`, keeping its phone number.
- `a` or `b` is `"none"`: return `a` unchanged.

**`Server(text)`** keeps the notice in `self.text`.

- `place(seen, change)`: a phone made `change` after seeing only the first `seen` placed changes. Transform it against each later one in turn, apply it, and return it as placed, `"none"` too.

**`Phone(number, text)`** keeps its screen's text in `self.text`.

- `local(change)`: the teacher made this change on the screen. Show it at once. It waits until it comes back from the server.
- `next()`: return `(seen, change)` for the oldest waiting change, even a `"none"`. Return `None` if nothing waits or one is sent and not yet back. `seen` counts the placed changes that have arrived here, its own too; `change` must fit the text made by exactly those.
- `arrived(change)`: the next placed change arrives. This phone's own stops waiting; the screen stays. For any other, the screen already has the waiting changes in it: oldest first, transform it and the waiting one past each other, both as they were before that step. Then show it.

**In Java, C++ and JavaScript.**

- A change is a `Change` in Java and C++, and an object `{ phone, kind, pos, text }` in JavaScript, with the same four names. `self.text` means the field `text`.
- `next()` returns a `Message` with `seen` and `change` in Java and C++, and `{ seen, change }` in JavaScript. For `None` return `null`, in C++ `nullopt`.
- In Java, `apply` and `transform` belong to `Changes`: write `Changes.apply(text, change)`.
- `transform` returns a new change and leaves `a` and `b` as they were: other phones get the same ones.
