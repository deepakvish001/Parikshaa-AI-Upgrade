The hostel office prints slips from templates. A template has tags such as `{{ room.no | pad:4 }}`, and the details of a student are a nested object.

**Write the function `render(template, data)`** that returns the filled line.

A tag is `{{`, then any text without `{` or `}`, then `}}`. Split that text at `|` and trim the spaces around every piece. The first piece is the **path**, the others are **filters**.

- A path is one or more names joined by dots. A name starts with a small letter and goes on with small letters or digits.
- The filters are `upper`, `lower`, `pad:N` (add `.` at the end until the length is `N`; `N` has 1 or 2 digits) and `or:WORD` (if the text is empty, use `WORD`, made of letters and digits). They act from left to right.

If the path or any filter is not of these forms, the tag stays **exactly as written**. Otherwise follow the path through `data`, using only the object's **own** keys. If a key is missing, or the path ends on an object, the text is empty. A number is written in the usual way, `0` too.

Text put in place of a tag is never read again as a tag.
