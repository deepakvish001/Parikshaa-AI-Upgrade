WITH signed AS (
  SELECT book_dt AS day, memo_no AS memo, amt_paise AS paise FROM day_book
  UNION ALL
  SELECT dep_dt, memo_ref, -amt_paise FROM cash_slip
),
bad AS (
  SELECT day, memo, SUM(paise) AS gap
  FROM signed
  GROUP BY day, memo
  HAVING SUM(paise) <> 0
),
lucky AS (
  SELECT day, COUNT(*) AS bad_memos FROM bad GROUP BY day HAVING SUM(gap) = 0
)
SELECT l.day,
       (SELECT SUM(b.amt_paise) FROM day_book AS b WHERE b.book_dt = l.day) AS total_paise,
       l.bad_memos
FROM lucky AS l
ORDER BY l.day;
