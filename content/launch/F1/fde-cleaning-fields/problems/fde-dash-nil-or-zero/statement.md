A chain of medicine shops is copying its paper registers into one system. Whoever filled the register had no box for "I do not know", so they wrote a dash, `NA`, `nil` or a zero. The first import turned all of these into empty fields. The next morning a pharmacist called: "Forty patients told us that they have **no allergies**. Your screen says we never asked them."

**Write `clean_row(row, kinds)`.** `kinds` gives each column's kind: `text`, `count`, `amount` or `answer`. Return a dict with exactly the columns of `kinds`. A missing value becomes `None`. Capital letters and spaces at the two ends never matter for these marks:

1. In every column, `null`, empty text, `-`, `--`, `na`, `n/a` and the text `null` are missing. So is a column that the row does not have.
2. `nil` and `none` depend on the kind. In an `answer` column they are the patient's answer: put the text `none`. In a `count` column they mean the number `0`. In `text` and `amount` columns they are missing.
3. Zero is the number `0` or the text `0`, `0.0` or `0.00`. In an `amount` column (a price, a bill) nobody means a real zero, so it is missing. In the other kinds zero is a value like any other.
4. Every other value stays. Text loses the spaces at its two ends.
