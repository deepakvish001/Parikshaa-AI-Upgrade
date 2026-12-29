**Write `number_sources(question, passages, limit)`: turn the passages of a search into a prompt with numbered sources.**

A university's helper must say which passage it used. In the first version one rule came twice, from two files. Another had a footnote `[2]` in its text, and the model took that for source 2.

Each passage is a dict with `id`, `title`, `page` and `text`; the best comes first.

1. **Clean** the question, every title and every text: each run of spaces and line breaks becomes one space, none stays at the ends, `[` becomes `(` and `]` becomes `)`.
2. Go through the passages in order. Skip one whose cleaned text is empty, or is exactly that of a passage already taken, whatever its title. Take the others, until `limit` are taken.
3. Number the taken ones 1, 2, 3, …

The prompt has these lines, joined by `\n`, with an empty line before the question:

```
Sources:
[1] Hostel Rules, page 14: Gates close at 9 pm.
[2] Exam Rules, page 3: Bring the hall ticket.

Question: When do the gates close?
```

**Return `{"prompt": prompt, "sources": ids}`**, where `ids` holds the `id` of each source in the order of the numbers. If no passage is taken, **return `{"prompt": None, "sources": []}`**.
