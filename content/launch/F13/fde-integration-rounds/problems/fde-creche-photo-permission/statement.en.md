**The round:** 60 minutes, one page from the customer, one small server.

> We run eleven creches in Pune. Parents tell us on paper if we may print their child's photo or take the child on a trip. In October a photo of little Ira was in our newsletter. Her mother had said no in August. We found her paper only later. We want one place that knows, that the printer can ask, and that can show us afterwards who said what. – Mrs Deshpande

**Write four routes in `server.js`.** `book.js` keeps the book: `readBook()` gives all entries, oldest first, and `addToBook({child, purpose, answer, version, by})` adds one and gives it back with its `no` and `at`. The book stays after a restart. `texts.json` holds, for each purpose, the text that parents agree to and its present `version`.

| Route | Answer |
|---|---|
| `POST /children/:child/answers` with `{"purpose": "photo", "answer": "yes", "version": 3, "by": "Sneha Kulkarni"}` | `201` and the entry from the book |
| `GET /children/:child/answers` | `200` and all entries of this child, oldest first; `[]` if none |
| `GET /children/:child/may?purpose=photo` | `200` `{"may": true, "why": "said yes"}` |
| `GET /lists/:purpose` | `200` `{"purpose": "photo", "children": ["C-07", "C-12"]}`: all who may now, sorted by id |

**The rules**

- The **last** answer for a child and a purpose counts, whoever gave it. One purpose says nothing about another.
- A yes is a yes to a text. When the text has changed since (its `version` is higher now), the old yes counts no more.
- `may` is `true` only with `"said yes"`. Otherwise `why` is `"never asked"`, `"said no"`, or `"said yes to an old text"`.
- A new yes must be for the present version: any other gets `409` with `{"error": "The text has changed", "version": 3}` and is not written. **A no is always taken**, whatever its version: a parent with last year's paper may still say no.
- `400` with an `error` in your words: a purpose that is not in `texts.json` (on every route that has one), an `answer` other than `yes` or `no`, a `version` that is no whole number, `by` missing, empty or only spaces.

The server listens on `process.env.PORT`; you may use `express` and `zod`.
