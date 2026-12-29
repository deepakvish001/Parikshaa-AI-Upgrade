A charity runs eye camps in villages and sends its patient sheet to a chain of opticians. Four volunteers typed it, and somebody pasted some rows twice. The charity asks: "How many rows were pasted again, and how many are the same patient typed in another way?"

**Write `read_sheet(rows)`.** A row is a dict with `name` (text or `None`), `phone` (text, a number or `None`) and `camp` (text). Go through the rows in order and compare each with **all** earlier rows, also with those you did not keep:

1. **Pasted**: all three fields are the same as in an earlier row, exactly as written. The number `9820012345` and the text `"9820012345"` are not written the same.
2. **Cleaned**: not pasted, but all three fields are the same as in an earlier row after cleaning.
3. Every other row is **kept**.

Cleaning works like this:

- `name` and `camp`: small letters, no spaces or tabs at the ends, and one space wherever there are several spaces or tabs. `None` becomes empty text.
- `phone`: only its digits, and of those the **last ten**. With fewer than ten digits, or `None`, the row has no phone.

A row with no phone or an empty name after cleaning is never counted as "cleaned": two women called Sita Bai in one village may be two patients. It can still be "pasted".

Return `{"pasted": …, "cleaned": …, "kept": […]}`. `kept` holds the row numbers in order; the first row is 1.
