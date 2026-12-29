**Write `read_sheet(rows)`**: count the repeated rows of a patient sheet and say which rows to keep.

A charity's volunteers typed the sheet at eye camps. Some rows were pasted twice, some patients typed again in another way.

A row is a dict with `name` (text or `None`), `phone` (text, a number or `None`) and `camp` (text). Go in order and compare each row with **all** earlier rows, also those you did not keep:

1. **Pasted**: all three fields are the same as in an earlier row, exactly as written. The number `9820012345` and the text `"9820012345"` are not the same here.
2. **Cleaned**: not pasted, but all three fields are the same as in an earlier row after cleaning.
3. Every other row is **kept**.

Cleaning:

- `name` and `camp`: small letters, no spaces or tabs at the ends, one space for several spaces or tabs. `None` becomes empty text.
- `phone`: only the digits, and of those the **last ten**. With fewer than ten, or `None`, there is no phone.

A row with no phone or an empty name after cleaning is never "cleaned", but it can be "pasted".

**Return `{"pasted": …, "cleaned": …, "kept": […]}`**: two counts, and the row numbers kept, in order. The first row is 1.
