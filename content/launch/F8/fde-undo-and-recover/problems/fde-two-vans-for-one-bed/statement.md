Run a tool call of the model, unless the same thing was already done for this request.

Two vans came to one customer for the same bed: after a restart the model had written the same step again, in slightly different words.

**Write `do_once(book, desk, cards, request, call)`.**

- `call`: `{"id": "c-7", "tool": "book_van", "args": {...}}`. The `id` is new each time the model writes a call.
- `cards[tool]` says how to read the args: `{"same": ["order", "leg"], "free": ["note"]}`. The `same` fields say **which thing** it is. The `free` fields are only words. All other args are its **details**. A field that is missing counts as `None`, in all three groups.
- `request`: the ID of the customer's request. In another request the same thing may be done again.
- `desk.call(tool, args)` really does it, and returns `{"ok": True, "ref": "D-1"}` or `{"ok": False, "why": "..."}`.
- `book`: a dict that you fill as you like. After each call it is written to disk **as JSON** and read again.

Two calls mean the same thing if the request, the tool and the values of all `same` fields are equal.

1. A tool without a card only reads: always call the desk and **return its answer**.
2. The thing is not done yet: call the desk and **return its answer**. Only an answer with `ok` true counts as done.
3. The thing is done, with the **same details**: do not call. **Return the answer from back then.**
4. The thing is done, with **other details**: do not call. **Return** `{"ok": False, "why": "done before", "first": {...}}`, where `first` holds the args of the call that did it, exactly as they were.
