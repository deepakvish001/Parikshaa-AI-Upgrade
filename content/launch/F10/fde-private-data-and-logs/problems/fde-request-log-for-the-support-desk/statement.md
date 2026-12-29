A pathology lab's booking app fails now and then. The lab wants to send its request log to an outside support desk, but every request holds patients' names, phones and birth dates, some of them deep inside lists and family members.

**Write `mask(record, hide, tail)`.** It returns a copy of `record` that is safe to send. `hide` and `tail` are sets of key names in small letters.

Go through the whole record, at any depth, lists too. Compare a key with the sets without regard to capital letters: `Phone` and `PHONE` are both `phone`.

- The value under a key in `hide` becomes `"***"`, whatever it is: a text, a number, a list or a whole object. Only `null` stays `null`, so that support can see that it was missing.
- Under a key in `tail`, every text and every whole number, **at any depth below that key**, becomes a text in which each character is `*` except the last two. If it has 4 characters or fewer, all of them become `*`. The minus of a number is a character too. `true`, `false` and `null` stay. A `hide` key below it still follows the first rule.
- Everything else stays as it is. Keys are never changed.

The app goes on working with the record after you return, so **do not change `record` itself**. The program around your function checks this and prints it as `untouched`.
