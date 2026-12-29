Give spellings like `nahi`, `nahin`, `nahee`, `nahiii` one common form: the most used one.

Each word gets a **key** by these rules, each applied once, in order:

1. A run of two or more `e` becomes one `i`; of `o`, one `u`.
2. `ph` becomes `f`, then `w` becomes `v`, and `z` becomes `j`.
3. After one of `b c d g j k t`, the whole run of `h` that follows is dropped.
4. Every run of the same letter becomes one letter.
5. If the word now has 4 or more letters and ends with a vowel (`a e i o u`) then `n`, that `n` is dropped.

For example `theek` goes to `thik`, then `tik`.

Words with the same key form a **group**. Every word becomes the group's most frequent spelling in the chat (ties: shortest, then alphabetically first). Words in `keep` (like `hai`, `hain`) are **left out completely**: unchanged and counted in no group.

**Write `one_spelling(words, keep)`.** `words` is the chat as a list, `keep` a list. Return `(new_words, changed, spellings)`: the new list in the same order, how many places changed, and the number of different words in the new list.
