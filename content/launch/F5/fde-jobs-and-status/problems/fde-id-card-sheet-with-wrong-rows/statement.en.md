A coaching institute orders its ID card photos from Kiran Colour Lab with one sheet, 900 rows long. Now one wrong size stops the import in the middle, and the office cannot say which rows went in. **Finish `POST /imports` in `server.js`**: a bad row is put aside and told about, every good row becomes an order.

The body is CSV with a heading: `photo`, `size` and `copies`, in any order. Other columns are allowed and ignored.

- A column missing: `400`, `{"error": "Columns missing", "missing": ["copies"]}` (in the order above), no job.
- Else `202`, `Location: /imports/1` and the job, at once.

**`GET /imports/:id`** gives the job at any time, `404` for an unknown one:

```json
{"id": 1, "state": "working", "rows": 4, "taken": 1, "refused": 1}
```

Rows are done one by one, from the top. `state` ends as `done`. Empty rows, those of commas alone too, are not counted.

**What is wrong with a row**, all of it, in this order, joined with `; `:

- `photo is empty`
- `size 5x9 is not ours` (`sizes` in `orders.js` has ours)
- `copies must be 1 to 100`: a whole number in digits
- if none of these: `addOrder({ photo, size, copies })`, `copies` as a number. It fails for a photo that was not uploaded; then its `message`.

**`GET /imports/:id/refused.csv`**: the bad rows so far, as a sheet that the office mends and sends again:

```
row,photo,size,copies,problem
3,IMG_2.jpg,5x9,0,size 5x9 is not ours; copies must be 1 to 100
```

`row` is the number they see in their sheet: the heading is row 1, and an empty row has a number too. A row that is too short has empty cells at its end.

`csv.js` has `parse(text)`, a list of rows, each a list of cells (an empty row is `[""]`), and `line(cells)`. To try it out, `POST /book/write` with `{"orders": 2}` lets `addOrder` finish twice. The server listens on `process.env.PORT`.
