**Write `one_page(findings, top)`**: turn a long list of findings into the biggest causes and how many children each one holds up.

A block education officer got a report of 4,000 lines, one for each fault, and closed it. She wants **one page**.

`findings` is a list of dicts with `school`, `row`, `column` and `problem`. Each school sent its own sheet, so a child is known by its school **and** its row number together.

- A **cause** is a `column` together with a `problem`: `phone` with `empty` is one cause, `name` with `empty` another.
- The same finding can be there more than once. A child counts once for a cause.

**Return a dict**:

- `children`: how many children have at least one finding;
- `causes`: the first `top` causes, worst first, each a dict with
  - `column` and `problem`;
  - `children`: how many have this cause;
  - `only`: how many of them have **no other** cause, so that mending this one makes the row clean;
  - `first`: the `[school, row]` of the first finding of this cause in the list;
- `others`: a dict for all causes after the first `top`: `causes`, how many they are, and `children`, how many children have at least one of them.

Worst first means: more `children` first, then more `only`, then by `column`, then by `problem`, both in text order.
