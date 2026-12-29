Every night a pump maker's 41,000 manual parts are turned into vectors again, although only about 30 of them have changed. The embedding service charges for each text. In March somebody tried to save money with a quick script. One night the shared drive could not open three manuals, the script took them for deleted, and in the morning the chat knew nothing about the TR-65.

**Write `update_index(index, embed, tonight, batch)`.**

`tonight` is a dict from the name of a manual to the list of its parts. A part is a dict with `id`, `page` and `text`. If a manual could not be opened, there is `None` in place of the list. A manual that the customer has taken away is not in the dict at all.

`index` is the search index from last night:

- `index.rows()` returns a dict from the ID of a part to `{"manual", "page", "mark"}`. `mark` is the fingerprint of its text.
- `index.put(id, manual, page, mark, vector)` stores a part, new or in place of the old one.
- `index.set_page(id, page)` changes only the page. It needs no vector.
- `index.delete(id)` takes a part out.

`embed(texts)` takes a list of 1 to `batch` texts and returns their vectors in the same order. Each text costs money and each call costs time. `mark(text)`, given in the program, returns the fingerprint: equal texts have equal marks, different texts have different marks.

After the run these promises hold:

1. The index has every part of tonight's open manuals, with its page, its mark and the vector of its text.
2. A part whose text has not changed is not embedded again. If its page has changed, use `set_page`. If nothing has changed, write nothing.
3. If several parts need a vector for the same text, this text is sent **once**. All calls but the last are full, so that there are as few as possible.
4. A part is deleted if its manual was opened tonight and it is not in it any more, or if its manual is not in `tonight`. Parts of a manual that **could not be opened** stay as they are.
