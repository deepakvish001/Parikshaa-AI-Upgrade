A staffing agency sends nurses to patients' homes. Their old system gives us every nurse's record each night. In the day the desk corrects records in our app: a wrong phone number, a new address. Each night the old system put the wrong number back, and on Monday the desk stopped using our app.

For each nurse we keep two records with the same fields: `shown`, what the app shows and the desk can edit, and `last`, what the old system sent us the last time. A field is **edited** when `shown` and `last` are different.

**Write `sync(nurse, sent)`.** `nurse` is `{"shown": {...}, "last": {...}}`, and `sent` is tonight's record, again with the same fields. For every field:

- not edited: `shown` takes the value of `sent`;
- edited: `shown` keeps the desk's value;
- in both cases `last` becomes the value of `sent`.

An edited field is also a **conflict** when the old system has sent something new tonight (`sent` is different from `last` as it was before tonight) and this new value is not the one the desk typed. The desk gets a note about each conflict, and must not get the same note again tomorrow.

Change `nurse` itself, and return the list of the names of the fields in conflict, in any order.
