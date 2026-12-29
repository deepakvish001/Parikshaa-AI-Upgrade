WITH time_line AS (
  SELECT entry_dt AS day, COALESCE(paise, 0) AS paise, NULL AS closing_paise FROM cash_book
  UNION ALL
  SELECT day, 0, closing_paise FROM passbook
),
running AS (
  SELECT day, closing_paise,
         SUM(paise) OVER (ORDER BY day RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS book_paise
  FROM time_line
),
numbered AS (
  SELECT day, book_paise, closing_paise, closing_paise - book_paise AS gap_paise,
         ROW_NUMBER() OVER (ORDER BY day) AS n
  FROM running
  WHERE closing_paise IS NOT NULL
)
SELECT t.day, t.book_paise, t.closing_paise, t.gap_paise,
       t.gap_paise - COALESCE(y.gap_paise, 0) AS new_gap
FROM numbered AS t
LEFT JOIN numbered AS y ON y.n = t.n - 1
WHERE t.gap_paise <> COALESCE(y.gap_paise, 0)
ORDER BY t.day;
