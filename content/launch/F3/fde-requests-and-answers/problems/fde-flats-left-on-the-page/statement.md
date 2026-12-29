A property portal shows "12 flats left" on every project's page. The number comes from the builder's sales system, which the portal asks once an hour. Last night 60 projects said "0 flats left" for two hours, though nothing was sold: the builder's system was under repair.

**Write `page_after(old, status, body)`.** It gets the number on the page now, `old` (`None` when the page shows no number yet), and one answer of the builder's system. It returns the number the page must show next:

- `status` is `200`: `body` is JSON text like `{"available": 12}`. Return that number.
- `status` is `404`: the builder has taken the project down. Return `None`.
- any other `status`: the builder's system could not answer. Return `old`, whatever the body says. Such a body can be a sentence, a web page, empty, or JSON.

The program around your function plays the hours one after another and prints the page after each of them.
