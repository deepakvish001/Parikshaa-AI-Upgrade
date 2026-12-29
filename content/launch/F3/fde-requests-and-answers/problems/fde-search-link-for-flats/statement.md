Build the link that asks a builder's system for flats, with every sign written safely.

Some of the portal's searches come back empty: a project with a `/` in its name, a locality with `&`, every search with a space.

**Write `search_link(base, path, params)`** and **return the whole link, a text**.

- `base` is the start, like `https://sales.builder.example/api`. It may end with one `/` or with none. Between `base` and the first part of `path` stands exactly one `/`.
- `path` is a list of texts, joined with `/`. Each text is **one** part, even with a `/` in it.
- `params` is a list of `[name, value]` pairs. After `?` they stand as `name=value`, in their order, with `&` between them. With nothing to write there is no `?`.

A value can be:

- `None`: the filter was not used, so leave the pair out;
- a text or a whole number: write it, an empty text too (`name=`);
- `True` or `False`: write `true` or `false`;
- a list of texts and numbers: one pair for every item, all with the same name; an empty list writes nothing.

**Encoding.** In parts, names and values the letters `A-Z a-z`, the digits and `-`, `_`, `.`, `~` stay. Everything else becomes `%` and two capital hex digits for each of its UTF-8 bytes. A space is `%20`, never `+`.
