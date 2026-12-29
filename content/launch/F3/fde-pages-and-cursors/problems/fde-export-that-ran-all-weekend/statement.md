Export all pages of a catalogue, and stop safely when the server sends you round in a circle.

A museum's export started on Friday was still running on Monday, with the same sarees on the disk again and again. The old server had handed out a cursor for the second time.

**Write `safe_export(client, most)`.** `client.page(cursor)` makes one call and returns `{"rows": [...], "next": ...}`. The first call sends `None`. `next` is the cursor for the following page; `null` (`None` in Python) means that there is no other page. A cursor is a text or a whole number, and `0` is a cursor like any other.

A row is a dict with `no` and `title`. After each page do this, in this order:

1. Add the rows whose `no` you do not have yet. Some rows come twice; keep the first one.
2. If `next` is `None`, stop: `"done"`.
3. If you have **already sent** this cursor, stop: `"loop"`.
4. If you have made `most` calls, stop: `"limit"`.
5. Otherwise send this cursor.

A page that brings nothing new is not a reason to stop.

**Return a dict** with `nos`, the list of the numbers you kept, in the order they came, and `ended`, one of the three words.
