**Split the old expense importer into stages**, so that every bad row is reported with the stage that refused it.

The old `run` is in your part of the starter. It reads, checks and saves in one loop and says only `bad`.

Given are `Expense(day, category, amount)`, the result `Parsed`, made with `Parsed.good(expense)` or `Parsed.bad(error)`, and three interfaces:

- `Check`: `problem(expense)` returns a word, or `""` when all is well.
- `ExpenseStore`: `save(expense)` returns false when the store refuses.
- `Report`: `saved(row, expense)` and `failed(row, stage, why)`, where `row` is the row's number.

Write:

- `RowParser()`: `parse(row)` returns a `Parsed`. The error is `columns` when the row does not have exactly three words, otherwise `number` when the first or the third word is not made of digits only. It knows no limits: day `99` is a number.
- `LimitCheck(most)`, a `Check`: `day` when the day is not 1 to 31, otherwise `amount` when the amount is `0` or more than `most`.
- `LineReport()`, a `Report`: `lines()` returns a line like `3 parse number` for every failed row, in order. `summary()` returns `saved 2 parse 1 check 0 save 0`, the saved rows and the failed rows of each stage.
- `Importer(parser, check, store, report)`: `run(rows)` takes the rows in order, numbered from 1. Each row is parsed, then checked, then saved. At the first stage that refuses, the importer calls `failed` once, with the stage `parse`, `check` or `save`; for `save` the word is `refused`. For a good row it calls `saved`. A bad row never stops the rows after it. `run` returns the number of saved rows.

The program also has a check, a report and the store of its own. So the parser may not check limits, and the importer may not know any rule itself.
