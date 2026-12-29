WITH per_day AS (SELECT entry_dt, SUM(paise) AS paise FROM cash_book GROUP BY entry_dt),
balances AS (
  SELECT p.day, p.closing_paise, SUM(COALESCE(d.paise, 0)) OVER (ORDER BY p.day) AS book_paise
  FROM passbook AS p LEFT JOIN per_day AS d ON d.entry_dt = p.day
),
gaps AS (
  SELECT day, book_paise, closing_paise, closing_paise - book_paise AS gap_paise,
         closing_paise - book_paise - LAG(closing_paise - book_paise, 1, 0) OVER (ORDER BY day) AS new_gap
  FROM balances
)
SELECT day, book_paise, closing_paise, gap_paise, new_gap FROM gaps WHERE new_gap <> 0 ORDER BY day;
