Turn a week of typed weight messages into a pay sheet, and list every line that could not be used. **Write `pay_sheet(workers, rates, lines)`.**

Mr. Selvan's tea estate pays its pluckers by weight. Field writers send one line for each basket: `T-07, hill, 12.5`.

- `workers`: a dict from code to name, codes in capitals.
- `rates`: a dict from field to the pay for **one kilogram** in paise, fields in small letters.
- `lines`: the list of texts.

**A good line**

1. It has exactly three parts between commas: code, field, weight in kilograms. Spaces around a part mean nothing.
2. Codes and fields may be typed in small or capital letters: `t-07` is `T-07`, `Hill` is `hill`.
3. A weight is digits, and after them there may be a point and **exactly one** more digit: `12` or `12.5`.

**Return a dict with two lists**

- `pay`: one dict for every worker with a good line, sorted by code: `code`, `name`, `kg` (the whole weight as text with one digit after the point, like `"31.0"`) and `paise`. Add up all baskets of the worker first, and **round only that sum** to a whole paisa, half a paisa up.
- `left_out`: one dict for every other line, in the order of `lines`: `line` (its number, the first is 1) and `why`, the first of these that fits: `unreadable` (not three parts, or not such a weight), `no such worker`, `no such field`.
