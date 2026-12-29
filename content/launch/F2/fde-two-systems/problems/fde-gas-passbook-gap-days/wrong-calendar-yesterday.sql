WITH balances AS (
  SELECT p.day, p.closing_paise,
         COALESCE((SELECT SUM(c.paise) FROM cash_book AS c WHERE c.entry_dt <= p.day), 0) AS book_paise
  FROM passbook AS p
)
SELECT t.day, t.book_paise, t.closing_paise, t.closing_paise - t.book_paise AS gap_paise,
       t.closing_paise - t.book_paise - COALESCE(y.closing_paise - y.book_paise, 0) AS new_gap
FROM balances AS t LEFT JOIN balances AS y ON y.day = DATE(t.day, '-1 day')
WHERE t.closing_paise - t.book_paise <> COALESCE(y.closing_paise - y.book_paise, 0)
ORDER BY t.day;
