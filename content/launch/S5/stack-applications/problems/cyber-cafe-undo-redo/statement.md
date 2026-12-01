At Sonu's cyber cafe in Patna, people type wedding cards and job forms on an old editor. It has only five keys, and the text is a single line of lowercase letters that starts empty:

- `T c`: type the letter `c` at the end of the text.
- `D k`: delete the last `k` letters. If the text has fewer than `k` letters, delete all of them. If the text is empty, nothing happens.
- `U`: undo. Reverse the newest **edit** that has not been undone yet. If there is none, nothing happens.
- `R`: redo. Do again the edit that was undone most recently and not redone yet. If there is none, nothing happens.
- `Q p`: print the `p`-th letter of the text (counting from 1), or `-` if the text is shorter than `p`.

An **edit** is a `T`, or a `D` that really deleted something. Edits are undone newest first, and redone in the reverse order of their undos. **Any new edit clears the redo list**: after `U` and then a new `T`, a following `R` does nothing.

For example, from `abc`: `D 2` gives `a`, `T x` gives `ax`, `U` gives `a`, `U` gives `abc`, and `R` gives `a` again.

**For every `Q`, print the answer on its own line.**

Write five functions: `typeChar(c)`, `deleteLast(k)`, `undo()`, `redo()` and `charAt(p)` (in Python and C: `type_char`, `delete_last`, `undo`, `redo`, `char_at`). There can be 200000 keys, and one `D` can delete over 60000 letters and then be undone and redone again and again, so every function must be `O(1)`: an undo or redo must not move all the deleted letters.
