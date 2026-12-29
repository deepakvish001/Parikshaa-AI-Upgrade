Match the header cells of a table to our own field names, and return its rows under those names.

Milk centres send a dairy cooperative the same table under different headers: `Member No.`, `MEMBER_NO`, `code`, in any order. A wrong guess would pay the wrong member.

**Write `read_table(names, header, rows)`.** `names` maps each of our fields to a list of names people use for it; the field's own name is always allowed too. `header` is the list of header cells. `rows` is the list of rows, each as long as the header.

**Tidy** both names before you compare: small letters; everything that is not a letter or a digit becomes a space; several spaces become one; none at the ends. `Member_No.` and ` MEMBER  NO` are both `member no`. Then two names match only if they are **equal**: `fat kg` is not `fat`.

**Return a dict with four lists:**

- `missing`: our fields that no column matches, in any order.
- `twice`: our fields that two or more columns match, in any order.
- `unknown`: the header cells that match no field, exactly as typed, from left to right. Ignore a cell with nothing left after tidying.
- `rows`: one dict for each row, from our field to its cell, without other columns. Empty if `missing` or `twice` is not empty.
