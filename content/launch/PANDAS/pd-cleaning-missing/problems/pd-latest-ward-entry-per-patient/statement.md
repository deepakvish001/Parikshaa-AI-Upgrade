A hospital desk adds a new row to its register every time a patient is moved. A row has the patient number `pid` and the `ward`. The same patient can appear many times, and only the **latest row** of each patient is true. Lower rows are later.

**Write the function `latest_entries(df)`.** `df` has the columns `pid` (whole numbers) and `ward` (text). Return a frame with the same two columns that holds, for every patient, only the latest row. The rows that stay keep the order they have in the register.

A patient may go back to a ward where they were before. The program prints your rows as `pid:ward`.
