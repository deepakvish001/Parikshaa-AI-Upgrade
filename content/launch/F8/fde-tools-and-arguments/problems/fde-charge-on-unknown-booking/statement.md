**Write `unseen_ids(history, args)`: find the IDs in a tool call that the model cannot have seen in the chat.**

A hotel guest asked to put dinner on his room. The model called `add_charge` with `"booking_id": "BK-2043"`, a number it had made up. The booking existed, and a stranger paid.

Look at each argument in `args` whose name ends with `_id`. `history` is the chat so far, a list of dicts:

- `{"from": "guest", "text": ...}`: what the guest wrote.
- `{"from": "model", "text": ...}` or `{"from": "model", "tool": ..., "args": {...}}`: what the model wrote, or a tool that it called.
- `{"from": "tool", "ok": True or False, "data": ...}`: the answer of a tool. `data` may hold dicts and lists inside each other to any depth.

An ID was seen if one of these is true:

1. A tool answer with `ok` true has, at any depth, a dict with the **same field name** and exactly this value. A `guest_id` is no `booking_id`, even with the same text.
2. The guest wrote it as a whole word, in any capital letters. A word is an unbroken run of the letters `A` to `Z` and `a` to `z`, the digits and `-`, as long as possible.

What the model wrote or called proves nothing. Neither does a tool answer with `ok` false.

**Return a list, in any order, with one dict for each unseen ID: `{"field": ..., "value": ..., "seen": [...]}`.** `"seen"` holds all different texts that tool answers with `ok` true had under this field name, sorted.
