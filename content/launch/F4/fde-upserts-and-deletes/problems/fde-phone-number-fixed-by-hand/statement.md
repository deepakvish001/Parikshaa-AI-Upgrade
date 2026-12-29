**Write `sync(nurse, sent)`**: bring tonight's record from the old system into a nurse's record, but keep what the desk corrected by hand.

A staffing agency's desk corrects wrong phone numbers in our app in the day. Each night the old system put the wrong number back.

- `nurse` is `{"shown": {...}, "last": {...}}`: `shown` is what the app shows and the desk can edit, `last` is what the old system sent the last time.
- `sent` is tonight's record. All three have the same fields.

A field is **edited** when `shown` and `last` are different. For every field:

- not edited: `shown` takes the value of `sent`;
- edited: `shown` keeps the desk's value;
- in both cases `last` becomes the value of `sent`.

An edited field is also a **conflict** when `sent` is different from `last` as it was before tonight, and is not the value the desk typed. The desk gets a note about each conflict, and must not get the same note again tomorrow.

Change `nurse` itself. **Return the list of the names of the fields in conflict**, in any order.
