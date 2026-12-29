**Write a `SearchBox` that works with either of two very different engines, and never asks them for more than it needs.**

The box needs one thing only: "the first few titles for this word". So the box owns the interface `TitleSource`: `titles(word, limit)` returns at most `limit` titles, in the engine's order.

The engines are given and know nothing of that interface:

- `WordIndex`: `lookup(word)` returns the ids of all pages with this word, and `titleOf(id)` returns the title of one page.
- `PageServer`: `query(word, page)` returns the titles in groups of `3`. The groups are numbered `0`, `1`, `2` and so on. A group with fewer than `3` titles, also an empty one, is the last.

The old code in the editor asks for `1000` titles and cuts the list itself, and it has no class for `PageServer`. You write:

- `IndexTitles(index)`, a `TitleSource`: one `lookup`, then `titleOf` only for the first `limit` ids.
- `ServerTitles(server)`, a `TitleSource`: asks for group `0`, `1` and so on, and stops as soon as it has `limit` titles or has seen the last group.
- `SearchBox(source, limit)`:
  - `type(word)` returns at most `limit` titles. For a word of one letter it returns an empty list and asks nobody.
  - The box remembers the last word that it asked for, with the answer. Typing that word again gives the same titles and asks nobody, even when a one-letter word came between or new pages were added.
  - `switchTo(source)` uses another source from now on and forgets the remembered answer.

The program empties every list that `type` returns, so give it a list of its own that can be changed. It also counts all calls to the engines, and has a third `TitleSource`, `HouseTitles`.

In Python the names are `title_of` and `switch_to`.
