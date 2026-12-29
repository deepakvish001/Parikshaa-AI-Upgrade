**Write `shiftTimes(note, d)` that returns the note with every time moved by `d` minutes.** A note looks like `lights 06:30, shot (07:05)`.

- A time is written `HH:MM`, from `00:00` to `23:59`. It may touch brackets, commas, letters or `-`.
- `d` may be negative (earlier). The clock goes round: one minute after `23:59` is `00:00`.
- The new time is also written with two digits, a colon, two digits.
- Everything else in the note stays exactly as it is.

A colon that follows a digit, and digits that touch a time, never appear otherwise.
