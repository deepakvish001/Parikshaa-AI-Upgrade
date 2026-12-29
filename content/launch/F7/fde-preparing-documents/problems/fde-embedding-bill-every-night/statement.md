Bring a search index up to date with tonight's manuals, and pay only for texts that need a new vector.

A pump maker embeds all 41,000 manual parts again every night, though few have changed. A script that tried to save money took three manuals that did not open for deleted, and the chat forgot the TR-65.

**Write `update_index(index, embed, tonight, batch)`.**

- `tonight`: a dict from a manual's name to the list of its parts, each a dict with `id`, `page` and `text`. A manual that could not be opened has `None` instead. A manual that was taken away is not in the dict.
- `embed(texts)` takes 1 to `batch` texts and returns their vectors in the same order. Each text costs money, each call time.
- `mark(text)`, given, returns a fingerprint: equal for equal texts, different for different ones.

`index` is last night's index:

- `index.rows()`: a dict from part ID to `{"manual", "page", "mark"}`, with the `mark` of its text;
- `index.put(id, manual, page, mark, vector)` stores a part, new or over the old one;
- `index.set_page(id, page)` changes only the page;
- `index.delete(id)` takes a part out.

**After the run:**

1. The index has every part of tonight's open manuals, with its page, its mark and its text's vector.
2. A part with unchanged text is not embedded again; a new part always is, even if another part has the same text. If its page has changed, use `set_page`; if nothing has, write nothing.
3. A text that several parts need is sent **once**. All calls but the last are full.
4. A part is deleted if its manual was opened and no longer has it, or if its manual is not in `tonight`. Parts of a manual that **could not be opened** stay as they are.
