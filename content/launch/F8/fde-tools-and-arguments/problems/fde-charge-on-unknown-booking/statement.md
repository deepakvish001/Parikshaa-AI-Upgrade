A guest wrote "Please put the dinner on my room". The model had never looked up the booking. It called `add_charge` with `"booking_id": "BK-2043"`, a number that looked right. That booking exists, but it belongs to somebody else, and he paid for the dinner.

A check "does this ID exist" does not help here. The question is: **where did the model get it?** Write `unseen_ids(history, args)`. It looks at each argument whose name ends with `_id` and returns one dict for each ID that the model cannot have seen: `{"field": ..., "value": ..., "seen": [...]}`, in any order.

`history` is the chat so far, a list of dicts:

- `{"from": "guest", "text": ...}`: what the guest wrote.
- `{"from": "model", "text": ...}` or `{"from": "model", "tool": ..., "args": {...}}`: what the model wrote, or a tool that it called.
- `{"from": "tool", "ok": True or False, "data": ...}`: the answer of a tool. `data` may hold dicts and lists inside each other to any depth.

An ID was seen if one of these is true:

1. A tool answer with `ok` true has, at any depth, a dict with the **same field name** and exactly this value. A `guest_id` is no `booking_id`, even with the same text.
2. The guest wrote it as a whole word, in any capital letters. A word is an unbroken run of the letters `A` to `Z` and `a` to `z`, the digits and `-`, as long as possible.

What the model itself wrote or called proves nothing. A tool answer with `ok` false proves nothing either: it often only repeats the ID it did not find.

`"seen"` helps the model to correct itself: all different texts that good tool answers had under this field name, sorted.
