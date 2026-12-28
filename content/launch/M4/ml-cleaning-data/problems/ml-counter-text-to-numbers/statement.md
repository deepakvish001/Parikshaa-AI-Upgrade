At a hardware shop in Madurai four people type amounts into one column, each in their own way: `1,250.50`, `Rs 300`, `(45)`, `12k`, `N/A`. Before anything can be added up, every text must become a number or be marked as missing.

Read each text with these steps, **in this order**. "Trim" means: remove the spaces at both ends. Capital and small letters are the same everywhere.

1. Trim. If nothing is left, or the text is `n/a`, `na`, `nil` or `-`, it is **missing**.
2. If it begins with `(` and ends with `)`, remove these two and trim. The final number changes its sign.
3. If it begins with `rs.`, remove that; if not, but it begins with `rs`, remove that. Then trim.
4. If it ends with `lakh`, remove that and multiply the number by 100000; if not, but it ends with `k`, remove that and multiply by 1000. Then trim.
5. Remove every comma, wherever it stands.
6. What is left must be a **plain number**: at most one `-` in front, then one or more digits, then, if there is a point, one or more digits after it. Nothing else may stand there, not even a space. If it is not a plain number, the text is **missing**.

Each step is done at most once. So `(-45)` is 45, and `-Rs 45` is missing.

**Write `clean_amounts(texts)`.** `texts` is a list of strings. Return a float array of the same length, with `np.nan` for every missing one.
