A bus company receives ticket requests as lines of text that **should** be JSON. Many are wrong.

**Write the function `readTicket(text)`.** It returns a new object `{ name, seat, fare }`, or throws an `Error` with one of these messages. Check in this order and stop at the first failure:

1. `bad json`: the text is not valid JSON.
2. `not an object`: the value is not an object (`null`, arrays, numbers, strings and booleans are not).
3. `bad name`: `name` is not a string, or has nothing left after `trim()`.
4. `bad seat`: `seat` is not a whole number from `1` to `40`.
5. `bad fare`: `fare` is not a finite number greater than `0`.

The returned object holds the **trimmed** name, the seat and the fare, in this order, and no other field. A number written inside quotes is a string, not a number. The program calls your function once for every line.
