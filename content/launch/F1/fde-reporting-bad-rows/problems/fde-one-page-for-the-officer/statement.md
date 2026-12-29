After the first upload the block education officer got a report of 4,000 lines, one for each thing that was wrong. She closed it. "Give me **one page**," she said. "What is the biggest cause, and how many children does it hold up?"

**Write `one_page(findings, top)`.** `findings` is a list of dicts with `school`, `row`, `column` and `problem`. Each school sent its own sheet, so a child is known by its school **and** its row number: row 7 is there in every sheet.

- A **cause** is a `column` together with a `problem`: `phone` with `empty` is one cause, `name` with `empty` is another.
- The checker ran twice for some sheets, so the same finding can be there more than once. A child counts once for a cause.

Return a dict:

- `children`: how many children have at least one finding;
- `causes`: the first `top` causes, worst first. Each is a dict with `column`, `problem`, `children` (how many have this cause), `only` (how many of them have **no other** cause, so that mending this one makes the child's row clean) and `first`, the `[school, row]` of the first finding of this cause in the list;
- `others`: a dict for all causes after the first `top`: `causes`, how many they are, and `children`, how many children have at least one of them.

Worst first means: more `children` first; if equal, more `only` first; if still equal, by `column`, then by `problem`, in the order of the texts.
