WITH balances AS (
  SELECT p.day, p.closing_paise,
         COALESCE((SELECT SUM(c.paise) FROM cash_book AS c WHERE c.entry_dt <= p.day), 0) AS book_paise
  FROM passbook AS p
),
gaps AS (
  SELECT day, book_paise, closing_paise,
         closing_paise - book_paise AS gap_paise,
         closing_paise - book_paise
           - LAG(closing_paise - book_paise, 1, 0) OVER (ORDER BY day) AS new_gap
  FROM balances
)
SELECT day, book_paise, closing_paise, gap_paise, new_gap
FROM gaps
WHERE new_gap <> 0
ORDER BY day;
