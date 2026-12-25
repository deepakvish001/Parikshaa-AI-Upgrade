The hostel laundry writes beds into an object `book`: the key is the bed number, the value is the number of clothes. A bed can be listed **before** its clothes are counted; its value is then `undefined`.

**Write `runLaundry(book, ops)`.** `book` starts empty. Each op is one of:

- `["list", bed]`: the bed is listed with value `undefined`. A listed bed keeps what it has.
- `["count", bed, x]`: the bed gets the value `x`, and is listed if it was not.
- `["leave", bed]`: the bed is **removed** from `book`.
- `["ask", bed]`: the answer is `"gone"` if the bed is not listed, `"waiting"` if it is listed but not counted, else the number.

It returns the array of the answers to the `ask` ops, and changes `book` itself. The program prints the answers, and then how many keys `book` has.
