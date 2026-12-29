Return a copy of a log record in which personal data is masked, at any depth.

A pathology lab wants to send its booking app's request log to an outside support desk. Every request holds patients' names, phones and birth dates, some deep inside lists.

**Write `mask(record, hide, tail)`.** `hide` and `tail` are sets of key names in small letters. Capital letters in a key do not matter: `Phone` and `PHONE` are both `phone`.

Go through the whole record, lists too:

- **Key in `hide`:** its value becomes `"***"`, whatever it is: text, number, list or a whole object. Only `null` stays `null`.
- **Key in `tail`:** every text and every whole number, **at any depth below that key**, becomes a text in which every character but the last two is `*`. With 4 characters or fewer, all become `*`. A number's minus is a character too. `true`, `false` and `null` stay. A `hide` key below it still follows the first rule.
- Everything else stays as it is. Keys never change.

**Return the masked copy, and do not change `record` itself**: the app still works with it. The program around your function checks this and prints it as `untouched`.
