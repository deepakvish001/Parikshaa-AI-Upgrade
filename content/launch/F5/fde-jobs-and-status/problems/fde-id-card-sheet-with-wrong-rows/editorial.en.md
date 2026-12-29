## The idea

A sheet can be wrong in two ways, and they need two answers. **The sheet itself** is wrong: a column is missing. Then no row can be read, and the office should hear it at once: `400`, no job. **One row** is wrong: then 899 others are fine. The job goes on, and the bad row comes back in a form that the office can use.

That form is a sheet with the same columns. They mend the rows in it and send that very file: only the refused rows are inside, so nothing is ordered twice, and the extra columns `row` and `problem` are ignored.

## Step by step

**1. Read the heading, not the places.** `heading.indexOf("size")` finds the column wherever the institute put it.

**2. Number first, leave out afterwards.** An empty row in the middle shifts every number below it if you filter before you count. The office then mends row 41 while row 42 is the wrong one.

**3. One `try` for one row.** `addOrder` can fail as well. Around the whole loop, the first photo that was not uploaded would end the import. Inside the loop it is one more problem of one row.

**4. All problems of a row at once.** Otherwise they mend the size, send again, and learn only then that the copies are wrong too.

**5. Count as you go.** `taken` and `refused` change row by row, so the job can be asked at any time.

## Common mistakes

- `Number(copies)` alone: `Number("")` is 0 and `Number("2e1")` is 20. Look at the text first.
- Everything or nothing. For money moved between accounts that is right; for 900 photos it means that one typing error stops a school.

## What to tell the customer

"Send the sheet as it is. What is right gets printed today. For the rest you get a small sheet with the reason beside each row: correct it there and send that one."

## The whole solution

[[code-tabs]]
