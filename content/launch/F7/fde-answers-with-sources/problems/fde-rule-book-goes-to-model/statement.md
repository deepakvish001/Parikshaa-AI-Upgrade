Sarvodaya University wants a helper that answers students from its own rule books. A search finds the passages, and a language model writes the answer. The model must say which passage it used, so every passage in the prompt gets a number.

The registrar tried a first version. The same rule came twice, because it stands in two files. One old rule had a footnote `[2]` in its text, and the model took that for source 2.

**Write `number_sources(question, passages, limit)`.** Each passage is a dict with `id`, `title`, `page` and `text`; the best passage comes first.

First **clean** the question, every title and every text in the same way: each run of spaces and line breaks becomes one space, none stays at the ends, `[` becomes `(` and `]` becomes `)`.

Then go through the passages in order:

- skip a passage whose cleaned text is empty;
- skip a passage whose cleaned text is exactly the cleaned text of one already taken, whatever its title;
- take every other one, until `limit` passages are taken.

The taken passages are numbered 1, 2, 3, … without a gap. Return `{"prompt": prompt, "sources": ids}`, where `ids` holds the `id` of source 1, then of source 2, and so on. The prompt has these lines, joined by `\n`, with an empty line before the question:

```
Sources:
[1] Hostel Rules, page 14: Gates close at 9 pm.
[2] Exam Rules, page 3: Bring the hall ticket.

Question: When do the gates close?
```

If no passage is taken, return `{"prompt": None, "sources": []}`: with nothing to read, the model is not asked at all.
