Mark the job titles that an AI reader took from resumes, after cleaning both sides in the same way.

Meera runs a recruitment desk for hospitals. Her spreadsheet calls right titles wrong: `STAFF  NURSE.` where she has `Staff Nurse`.

**Write `mark_titles(answers)`.** Every answer is a dict:

- `id`: the resume's number.
- `read`: what the reader gave, a text or `None`.
- `accepted`: the texts that Meera accepts, empty when the resume names no job.

Clean `read` and every accepted text in this order:

1. `unicodedata.normalize("NFKC", text)`: a joined letter `ﬁ` or a hard space becomes ordinary.
2. Small letters.
3. One space for several spaces, tabs or line breaks.
4. No spaces and no `.` `,` `;` `:` at the **end**, no spaces at the start. Other signs stay: `C++ trainer` is not `C trainer`.

An answer is right when the cleaned `read` equals a cleaned accepted text. With an empty `accepted`, it is right only when `read` is `None` or empty after cleaning. `None` is wrong wherever a title is accepted.

**Return a dict** with:

- `right`: how many.
- `wrong`: their ids, in order.
- `rescued`: in order, the ids of right answers where no accepted text is written exactly like `read`; only cleaning made them match. Never an answer that is right because nothing was read.
