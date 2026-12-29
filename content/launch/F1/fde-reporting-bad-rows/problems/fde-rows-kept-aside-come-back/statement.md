**Write the class `Desk`**: it loads good rows, keeps bad rows aside, and takes in their fixes later without overwriting newer data.

Schools mend the rows that a district's import kept aside and send back only the mended cells. One school's mends came after a newer file, and put the old classes back.

`check(cells)` is given: it returns the list of problems of a row, empty for a good one. `cells` is a dict with `id`, `class` and `age`, each a text or `None`.

**`take_file(number, rows)`**: a new file has come; the numbers grow. Each row is a dict with `row` and `cells`. No `id` is twice in one file.

- A good row is loaded: its cells become the child's record, in place of any older one with that `id`.
- A bad row is kept aside under the name `number-row`, like `3-17`. The child's older record stays as it is.
- Good or bad, if the row has an `id`: every row waiting with that `id` **from before this file** stops waiting and is now *replaced*. Look at the `id` it has now, with the mends so far.
- **Return** the names of the rows kept aside, in file order.

**`take_fixes(fixes)`**: each fix is a dict with `hold`, a name like `3-17`, and `cells`, only the mended cells. Take them one by one. **Return** a list with one `[hold, result, problems]` for each:

| Result | When |
|---|---|
| `unknown` | no row was ever kept aside under this name |
| `done` | an earlier fix has loaded this row |
| `replaced` | this row was replaced earlier |
| `waiting` | with the mended cells put in, `check` still finds problems. The row goes on waiting and **keeps** the mended cells |
| `replaced` | the row is good now, but the child's record comes from the same file as this row or a later one. The record stays, the row stops waiting |
| `loaded` | the row is good now and the child has no record from the same or a newer file. It becomes the child's record, and counts as coming from the file it was kept aside from. Other waiting rows are not looked at and go on waiting |

`problems` is what `check` found for `waiting`, otherwise an empty list. A fix may mend the `id` itself; the last three results then look at the mended `id`.

**`report()`** **returns** a dict: `children` maps each `id` to the cells of its record, `waiting` maps the name of each waiting row to its problems now.
