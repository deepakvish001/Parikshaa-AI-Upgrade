An editor's text is one line of lowercase letters, empty at the start. Process `q` keys:

- `T c`: type letter `c` at the end.
- `D k`: delete the last `k` letters (all, if fewer).
- `U`: undo the newest **edit** not yet undone.
- `R`: redo the most recently undone edit not yet redone.
- `Q p`: print the `p`-th letter (from 1), or `-` if the text is shorter.

An **edit** is a `T`, or a `D` that really deleted something. `U` and `R` do nothing when there is nothing to undo or redo. **Any new edit clears the redo list.** From `abc`: `D 2` gives `a`, `T x` gives `ax`, `U` gives `a`, `U` gives `abc`, `R` gives `a`.

**Print the answer to every `Q`.**

Write `typeChar(c)`, `deleteLast(k)`, `undo()`, `redo()` and `charAt(p)` (in Python and C: `type_char`, `delete_last`, `undo`, `redo`, `char_at`). There can be 200000 keys, and one `D` can delete over 60000 letters and be undone and redone again and again, so every function must be `O(1)`: undo or redo must not move all the deleted letters.
