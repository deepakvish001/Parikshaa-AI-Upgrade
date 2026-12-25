At night the mess serves a queue of students. Each student is served at the counter; the tiffin room is the backup.

**Write the function `serveQueue(rolls, counter, tiffin)`.** `counter(roll)` and `tiffin(roll)` return promises. Each fulfils with a price, or rejects with an `Error` that has a `code`.

- Serve the students **one at a time**, in the order of `rolls`. Make no call while another is still pending.
- Ask the counter first. If it rejects with code `"empty"`, ask the tiffin room for the same student.
- If the tiffin room also rejects with `"empty"`, the student gets nothing and the queue goes on.
- Any **other code**, from either place, ends the whole job: call nothing more, and reject with that **same** error object.

Fulfil with one string per student: `"roll counter price"`, `"roll tiffin price"` or `"roll none 0"`.
