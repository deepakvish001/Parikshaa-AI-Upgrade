A tea estate in Valparai pays its pluckers by weight. All week the field writers sent text messages, one line for each basket: `T-07, hill, 12.5`. On Saturday at four the manager, Mr. Selvan, needs the pay sheet, and also every line that did not go in, because a plucker will ask.

**Write `pay_sheet(workers, rates, lines)`.** `workers` is a dict from code to name, `rates` a dict from field to the pay for **one kilogram** in paise, and `lines` the list of texts.

A good line has exactly three parts between commas: code, field, weight in kilograms. Spaces around a part mean nothing. Codes and fields may be typed in small or capital letters: `t-07` is `T-07`, `Hill` is `hill`. (In `workers` all codes are in capitals, in `rates` all fields in small letters.) A weight is written in digits, and after them there may be a point and **exactly one** more digit: `12` or `12.5`.

Return a dict with two lists:

- `pay`: one dict for every worker with at least one good line, sorted by code: `code`, `name`, `kg` (the whole weight as text with one digit after the point, like `"31.0"`) and `paise`. Add up all baskets of the worker first, and **round only that sum** to a whole paisa, half a paisa up.
- `left_out`: one dict for every other line, in the order of `lines`: `line` (its number, the first is 1) and `why`. Check in this order and take the first that fits: `unreadable` (not three parts, or not such a weight), `no such worker`, `no such field`.
