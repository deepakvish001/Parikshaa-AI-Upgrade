Compare an English prompt with its Hindi translation and list what the translator must repair.

The Shehnai group's helpdesk changed the part about the advance in English, but not in Hindi. So the Hindi helper never asks for the advance.

**Write `compare(english, hindi)`.** Both are lists of parts; no id stands twice in one list.

- An English part has `id`, `version` (it grows with every change) and `text`.
- A Hindi part has `id`, `of` (the English version it was translated from) and `text`.

Both texts must have the same two things, because programs read them:

- a **place**: `{`, one or more of `a` to `z` and `_`, `}`, such as `{date}`;
- a **sign**: `[`, one or more of `A` to `Z`, `]`, such as `[BOOK]`.

Only **which** ones a text has counts, not where or how often.

**Return a list of lines.** For each English part, in order:

1. `<id>: missing` if no Hindi part has this id, or its text is empty or only white space. Then nothing more about this part.
2. Otherwise each that is true, in this order: `<id>: old` if `of` is not the English `version`; `<id>: places` if the places differ; `<id>: signs` if the signs differ.

After that, for each Hindi part whose id is not in English, in the order of the Hindi list, `<id>: extra`.
