Farhan drove to a customer with a bed. Another van with a helper was already at the door, for the same bed. The agent had been restarted in the middle of the request. The model planned again, wrote the same step in slightly different words, and the program believed it was a new one.

**Write `do_once(book, desk, cards, request, call)`.** It runs one tool call of the model, unless the thing is done already.

- `call` is `{"id": "c-7", "tool": "book_van", "args": {...}}`. The `id` is new each time the model writes a call.
- `cards[tool]` says how to read the args: `{"same": ["order", "leg"], "free": ["note"]}`. The `same` fields say **which thing** it is. The `free` fields are only words. All other args are its **details**, such as the slot. A field that is missing counts as `None`, in all three groups.
- `request` is the ID of the customer's request. In another request the same thing may be done again.
- `desk.call(tool, args)` really does it, and returns `{"ok": True, "ref": "D-1"}` or `{"ok": False, "why": "..."}`.
- `book` is a dict that you fill as you like. The agent can be restarted between any two calls. The program therefore writes `book` to disk **as JSON** after each call and reads it again.

Two calls mean the same thing if the request, the tool and the values of all `same` fields are equal. Then:

1. A tool without a card only reads: always call the desk and return its answer.
2. The thing is not done yet: call the desk and return its answer. Only an answer with `ok` true counts as done.
3. The thing is done, with the **same details**: do not call. Return the answer from back then.
4. The thing is done, with **other details**: do not call. Return `{"ok": False, "why": "done before", "first": {...}}`, where `first` holds the args of the call that did it, exactly as they were.
