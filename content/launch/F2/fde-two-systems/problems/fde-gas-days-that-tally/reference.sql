WITH both_sides AS (
  SELECT book_dt AS day, memo_no AS memo, amt_paise AS book, 0 AS bank FROM day_book
  UNION ALL
  SELECT dep_dt, memo_ref, 0, amt_paise FROM cash_slip
),
per_memo AS (
  SELECT day, memo, SUM(book) AS book, SUM(bank) AS bank
  FROM both_sides
  GROUP BY day, memo
)
SELECT day,
       SUM(book) AS total_paise,
       SUM(CASE WHEN book <> bank THEN 1 ELSE 0 END) AS bad_memos
FROM per_memo
GROUP BY day
HAVING SUM(book) = SUM(bank)
   AND SUM(CASE WHEN book <> bank THEN 1 ELSE 0 END) > 0
ORDER BY day;
