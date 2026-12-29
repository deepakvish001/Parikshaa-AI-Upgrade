The Shehnai group's helpdesk speaks English and Hindi, with one prompt in each language. In English the helper asks for the advance. In Hindi it never does: the part about the advance was rewritten in May, and nobody touched the Hindi sheet. You want a check that runs before every release and tells the translator exactly what to do.

A prompt is a list of parts. An English part has `id`, `version` (it grows with every change) and `text`. A Hindi part has `id`, `of` (the English version that it was translated from) and `text`.

Two things in a text must be the same in both languages, because programs read them:

- a **place**: `{`, one or more of `a` to `z` and `_`, `}`, such as `{date}`;
- a **sign**: `[`, one or more of `A` to `Z`, `]`, such as `[BOOK]`, which the model must write in its answer.

**Write `compare(english, hindi)`.** It returns a list of lines. For each English part, in order:

1. `<id>: missing` if there is no Hindi part with this id, or its text is empty or only white space. Then say nothing more about this part.
2. Otherwise each of these that is true, in this order: `<id>: old` if `of` is not the English `version`; `<id>: places` if the two texts do not have the same places; `<id>: signs` if they do not have the same signs.

After that, for each Hindi part whose id is not in English, in the order of the Hindi list, `<id>: extra`.

Hindi puts words in another order and may say a name twice. So only **which** places and signs a text has counts, not where or how often. No id stands twice in one list.
