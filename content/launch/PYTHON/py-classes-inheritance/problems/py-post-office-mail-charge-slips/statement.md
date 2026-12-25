A post office prints a slip for every piece of mail. All pieces make the slip the same way, but each kind works out its own charge.

**Write the classes `Mailpiece`, `Letter` and `Parcel`.**

- `Mailpiece` is only a common parent. It demands two methods from every child: `kind()` (a word) and `charge()` (rupees). It gives one method to all of them: `slip(registered)` returns the text `"<kind> <amount>"`, where the amount is `charge()`, plus 17 if `registered` is true.
- Making a `Mailpiece` itself, or a child that misses `kind()` or `charge()`, must raise `TypeError` at the moment the object is made.
- `Letter(w)`: kind `Letter`, 5 rupees for every started 20 grams.
- `Parcel(w)`: kind `Parcel`, 40 rupees for the first 500 grams, then 10 more for every further started 500 grams.

The program around the classes is written for you. It also writes its own children of `Mailpiece`.
