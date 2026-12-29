A property portal asks a builder's sales system for flats by a link. Some searches come back empty: the project "Sky/Line Phase 2", the locality "Bandra & Khar", every search with a space. The builder's team says: "You are asking for something else than you think."

**Write `search_link(base, path, params)`** and return the whole link, a text.

- `base` is the start, like `https://sales.builder.example/api`. It may end with one `/` or with none. Between `base` and the first part of `path` stands exactly one `/`.
- `path` is a list of texts, joined with `/`. Each text is **one** part, even when it has a `/` in it.
- `params` is a list of `[name, value]` pairs. After `?` they stand as `name=value`, in their order, with `&` between them. With nothing to write there is no `?`.

A value can be:

- `None`: the filter was not used, so leave the pair out;
- a text or a whole number: write it, and an empty text too (`name=`);
- `True` or `False`: write `true` or `false`;
- a list of texts and numbers: one pair for every item, all with the same name; an empty list writes nothing.

**Encoding.** In parts, names and values the letters `A-Z a-z`, the digits and `-`, `_`, `.`, `~` stay. Everything else becomes `%` and two capital hex digits for each of its UTF-8 bytes. The builder's system does not know `+` as a space: a space is `%20`.
