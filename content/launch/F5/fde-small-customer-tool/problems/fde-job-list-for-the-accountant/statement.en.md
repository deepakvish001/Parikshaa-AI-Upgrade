Mr. D'Souza keeps the accounts of the service network. He clicks `Download Indore`, opens the file in his spreadsheet program and calls: a Hindi name is a row of odd signs, some lines have a column too many, and one customer is called `2`. In the register that customer is `=1+1`: somebody typed it for fun, and next time it may be a formula that sends his sheet elsewhere.

**Mend `GET /cards.csv` in `server.js`.** The columns and the order of the cards stay as they are.

- `?city=Indore` gives the cards of that city alone; without `city`, all. A city without cards gives the line of headings alone.
- Headers: `Content-Type: text/csv; charset=utf-8` and `Content-Disposition: attachment; filename="cards.csv"`.
- The file begins with the sign `\uFEFF`, by which spreadsheet programs know UTF-8. Each line, the last too, ends in `\r\n`.
- **Amount** is in rupees with two decimals: `345000` paise is `3450.00`, a refund is `-450.50`. It is our own number and stays a number.
- **Every other column is text.** If a text begins with `=`, `+`, `-`, `@` or a tab, a `'` goes in front of it.
- A cell that holds a comma, a `"` or a line break stands in double quotes, with each `"` inside written twice. Other cells have no quotes.

For JC-2204 the line is:

```
JC-2204,2026-12-03,Indore,Salim Qureshi,9893077001,"'- wiper blades, front",-450.50
```

The server listens on `process.env.PORT`; you may use `express`.
