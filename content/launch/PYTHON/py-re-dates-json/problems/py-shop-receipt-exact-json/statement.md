Turn a sweet shop order, one line of JSON, into a receipt that is exact to the paisa. An order looks like `{"tax":5,"items":[{"name":"peda","price":12.5,"qty":2}]}`. `tax` is a whole percent. A `price` has at most 3 digits after the point.

**Write the function `receipt(text)`** that **returns the receipt as a JSON string**.

- A line amount is `price * qty`, rounded to 2 decimals, with halves going **up** (`0.125` becomes `0.13`).
- The same name can come twice: add its rounded line amounts.
- `sub` is the sum of the rounded amounts. `tax` is `sub * tax / 100`, rounded the same way. `total` is `sub + tax`.
- The receipt has the keys `count` (all quantities added, a number), `lines` (name to amount), `sub`, `tax` and `total`.
- Every money value is a **string with exactly 2 decimals**.
- All keys are in sorted order, also inside `lines`, and the JSON has no spaces.
