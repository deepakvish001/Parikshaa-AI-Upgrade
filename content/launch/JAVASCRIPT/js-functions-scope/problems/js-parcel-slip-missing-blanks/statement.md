A post office books parcels on a counter. The clerk may leave some boxes of the slip blank, and the program fills them.

**Write the function `makeParcel(weight, rate, fee, token)`.** It returns the object `{ weight, rate, fee, token }`. An argument that is `undefined` is filled like this:

- `rate`: the board rate **at the time of this call**, which `officeRate()` gives you.
- `fee`: `weight * rate`, with the rate of this slip.
- `token`: a new number from `nextToken()`.

A value that is given stays as it is, even `0`. Call `nextToken()` **only** when the token is blank, because every call uses up one token.

`officeRate`, `nextToken` and the rest of the program are written for you. The board rate changes during the day.
