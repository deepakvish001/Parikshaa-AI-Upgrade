Sixty village centres send the same monthly table to the dairy cooperative, and each one typed its own header: `Member No.`, `MEMBER_NO`, `code`, in any order. The office keeps a list of the names it has seen for each of its fields. When a table does not fit, a person must look at it. A wrong guess would pay the wrong member.

**Write `read_table(names, header, rows)`.**

- `names` is a dict from our field to the list of names that people use for it. Our own field name is always allowed too, even if it is not in its list.
- `header` is the list of the header cells, `rows` the list of rows, each with as many cells as the header.

**Tidy** a name before you compare it, on both sides: small letters; everything that is not a letter or a digit becomes a space; several spaces become one; none at the ends. So `Member_No.` and ` MEMBER  NO` are both `member no`. After that two names match only if they are **equal**: `fat kg` is not `fat`.

Return a dict with four lists:

- `missing`: our fields that no column matches.
- `twice`: our fields that two or more columns match.
- `unknown`: the header cells that match no field, exactly as they were typed, from left to right. A cell with nothing left after tidying is ignored.
- `rows`: one dict for each row, from our field to its cell, without the other columns. If `missing` or `twice` is not empty, `rows` is empty: nobody guesses.

The order inside `missing` and `twice` does not matter.
