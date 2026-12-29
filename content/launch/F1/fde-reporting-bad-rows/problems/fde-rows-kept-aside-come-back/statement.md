The district's import keeps bad rows aside and loads the rest. The schools mend the rows kept aside and send only the mended cells back. Last month a school sent its mends after two weeks. By then a newer file had brought the same children with their new classes, and the late mends put the old classes back.

**Write the class `Desk`** with three methods. A function `check(cells)` is given: it returns the list of problems of a row, empty for a good one. `cells` is a dict with `id`, `class` and `age`; a cell is a text or `None`.

**`take_file(number, rows)`**: a new file has come; the numbers grow. Each row is a dict with `row` and `cells`. Inside one file no `id` is there twice.

- A good row is loaded: its cells become the child's record, in place of any older record of that `id`.
- A bad row is kept aside under the name `number-row`, for example `3-17`. The child's older record, if there is one, stays as it is.
- Good or bad: when the row has an `id`, every row that was waiting with that `id` **from before this file** is out of date (look at the `id` it has now, with the mends so far). It stops waiting and is now *replaced*.
- Return the names of the rows kept aside, in the order of the file.

**`take_fixes(fixes)`**: each fix is a dict with `hold`, a name such as `3-17`, and `cells`, only the cells that were mended. Take them one by one. Return a list with one `[hold, result, problems]` for each:

| Result | When |
|---|---|
| `unknown` | no row was ever kept aside under this name |
| `done` | this row has been loaded by an earlier fix |
| `replaced` | this row was replaced earlier |
| `waiting` | with the mended cells put in, `check` still finds problems. The row goes on waiting, and it **keeps** the mended cells for the next fix |
| `replaced` | the row is good now, but the child's record comes from the same file as this row or from a later one. The record stays, and the row stops waiting |
| `loaded` | the row is good now, and nothing newer is there. It becomes the child's record, and it counts as coming from the file it was kept aside from |

`problems` is what `check` found for `waiting`, and an empty list for all the others. A fix may also mend the `id` itself; the last three results then look at the mended `id`.

**`report()`** returns a dict: `children` maps each `id` to the cells of its record, and `waiting` maps the name of each waiting row to its problems now.
