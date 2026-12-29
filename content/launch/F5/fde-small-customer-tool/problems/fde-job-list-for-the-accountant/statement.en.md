**Mend `GET /cards.csv` in `server.js`**, the download of job cards, so that a spreadsheet program shows every cell as it is in our register.

The accountant of a service network opens the file of `Download Indore`. A Hindi name is a row of odd signs, some lines have a column too many, and the customer `=1+1` is shown as `2`. Next time such a text may be a formula that sends his sheet elsewhere.

The columns and the order of the cards stay as they are.

- `?city=Indore` gives the cards of that city alone; without `city`, all. A city without cards gives only the line of headings.
- Headers: `Content-Type: text/csv; charset=utf-8` and `Content-Disposition: attachment; filename="cards.csv"`.
- The file begins with the sign `\uFEFF`, by which spreadsheet programs know UTF-8. Each line, the last too, ends in `\r\n`.
- **Amount** is in rupees with two decimals: `345000` paise is `3450.00`, a refund is `-450.50`. It stays a number.
- **Every other column is text.** If a text begins with `=`, `+`, `-`, `@` or a tab, put a `'` in front of it.
- A cell that holds a comma, a `"` or a line break stands in double quotes, with each `"` inside written twice. Other cells have no quotes.

For JC-2204 the line is:

```
JC-2204,2026-12-03,Indore,Salim Qureshi,9893077001,"'- wiper blades, front",-450.50
```

The server listens on `process.env.PORT`; you may use `express`.
