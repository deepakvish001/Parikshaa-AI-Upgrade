Decide which number of free flats a project's page must show after one answer of the builder's system.

A property portal shows "12 flats left" and asks the builder's sales system once an hour. Last night many pages said "0 flats left", though nothing was sold: the builder's system was under repair.

**Write `page_after(old, status, body)`.**

- `old`: the number on the page now, or `None` when the page shows no number yet.
- `status` and `body`: one answer of the builder's system.

**Return the number the page must show next:**

- `status` is `200`: `body` is JSON text like `{"available": 12}`. Return that number.
- `status` is `404`: the builder has taken the project down. Return `None`.
- any other `status`: the system could not answer. Return `old`, whatever the body says. It can be a sentence, a web page, empty, or JSON.

The program around your function plays the hours one after another and prints the page after each.
