A recruitment desk finds nurses and lab staff for hospitals. An AI reader takes the last job title from every resume. Meera, who runs the desk, compared it with her own list in a spreadsheet: "It says that most titles are wrong. But I look at them, and they are right!" The reader had written `STAFF  NURSE.` where she had `Staff Nurse`.

**Write `mark_titles(answers)`.** Every answer is a dict:

- `id`: the resume's number.
- `read`: what the reader gave, a text or `None`.
- `accepted`: the texts that Meera accepts. The list is empty when the resume names no job at all.

Clean `read` and every accepted text in the same way, in this order:

1. `unicodedata.normalize("NFKC", text)`. Text from a PDF often has a joined letter `ﬁ` or a hard space; this makes them ordinary.
2. Small letters.
3. One space wherever there are several spaces, tabs or line breaks.
4. Take away spaces and the signs `.` `,` `;` `:` at the **end**, and spaces at the start. Signs anywhere else stay: `C++ trainer` is not `C trainer`.

If `accepted` has texts, the answer is right when the cleaned `read` is equal to one of them, cleaned. If `accepted` is empty, it is right only when nothing was read: `None`, or a text that is empty after cleaning. `None` is wrong wherever a title is accepted.

Return a dict with `right` (how many), `wrong` (their ids in order) and `rescued` (in order, the ids of right answers that match an accepted text only after cleaning: none of the accepted texts is written exactly like `read`). An answer that is right because nothing was read is never rescued.
