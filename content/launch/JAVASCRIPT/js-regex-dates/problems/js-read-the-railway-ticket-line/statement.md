A railway counter clerk types tickets as one line of text, and some lines are typed wrong. A right line looks like `12951 B3-41 NDLS>BCT`:

- the train number: exactly 5 digits;
- one space;
- the coach: one capital letter and then 1 or 2 digits;
- a `-`, then the seat: 1 or 2 digits;
- one space;
- the source station, a `>`, and the destination station. A station is 2 to 4 capital letters.

Nothing may come before or after this.

**Write the function `readTicket(line)`.** For a right line it returns an object `{ train, coach, seat, from, to }`, where `seat` is a **number** and the others are strings. For any other line it returns `null`.
