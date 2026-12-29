A stock broker sends you the error lines of one morning: forty thousand of them. "Everything is broken," says the mail. You do not read forty thousand lines. You first ask how many **different** errors there are.

These two lines are the same error, only with other numbers and names:

`order 5521 of "Asha Rao" refused: price 1,820.50 too high`
`order 77 of "K. Iyer 2" refused: price 96 too high`

**Write `group_errors(lines, top)`.** `lines` holds dicts `{"at": "09:15:02", "text": "..."}` in time order. The **pattern** of a text is made like this:

1. Every part in double quotes, with its quotes, becomes `"*"`, whatever stands inside. Quotes always come in pairs.
2. In the rest, every number becomes `#`. A number is a run of digits; a `.` or a `,` that has a digit on both sides belongs to it. So `1,820.50` is one number and `10.4.0.7` too, but the dot at the end of a sentence stays.
3. **But** if a letter (`a` to `z`, `A` to `Z`) stands directly before the number, the number is part of a name and stays as it is: `E42` and `E43` are different errors, and `NIFTY50` is a name. A letter directly **after** the number changes nothing: `3021ms` becomes `#ms`.

Lines with the same pattern form one group. Return a dict:

- `groups`: the `top` biggest groups, biggest first; if two are equally big, the one that appeared first. Each is `{"pattern": ..., "count": ..., "first": ..., "example": ...}` with the time and the whole text of its first line.
- `kinds`: how many groups there are in all.
- `rest`: how many lines are in the groups that you did not show.
