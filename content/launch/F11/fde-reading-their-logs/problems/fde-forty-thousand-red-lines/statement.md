Group the error lines of a log, so that lines which differ only in numbers and names count as one error.

A stock broker sends you forty thousand error lines of one morning. You first ask how many **different** errors there are. These two are the same:

`order 5521 of "Asha Rao" refused: price 1,820.50 too high`
`order 77 of "K. Iyer 2" refused: price 96 too high`

**Write `group_errors(lines, top)`.** `lines` holds dicts `{"at": "09:15:02", "text": "..."}` in time order. Make the **pattern** of a text like this:

1. Each part in double quotes, with its quotes, becomes `"*"`. Quotes always come in pairs.
2. In the rest, each number becomes `#`. A number is a run of digits; a `.` or `,` with a digit on both sides belongs to it. So `1,820.50` and `10.4.0.7` are one number each, but the dot ending a sentence stays.
3. **But** a number directly after a letter (`a` to `z`, `A` to `Z`) stays: `E42` and `E43` are different errors, `NIFTY50` is a name. A letter directly **after** the number changes nothing: `3021ms` becomes `#ms`.

Lines with the same pattern form one group. **Return a dict:**

- `groups`: the `top` biggest groups, biggest first, on a tie the one that appeared first. Each is `{"pattern": ..., "count": ..., "first": ..., "example": ...}` with the time and whole text of its first line.
- `kinds`: how many groups there are in all.
- `rest`: how many lines are in the groups not shown.
