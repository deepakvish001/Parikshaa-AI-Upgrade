WITH late AS (
  SELECT b.br_cd, b.price_ps, m.week_ps,
         CAST(julianday(b.ret_on) - julianday(b.due_on) AS INTEGER) AS days
  FROM RTN_BK b
  JOIN RATE_MST m ON m.cat_cd = b.cat_cd
  WHERE b.ret_on > b.due_on
)
SELECT br_cd, COUNT(*) AS late_books,
       SUM(MIN((days + 6) / 7 * week_ps, price_ps)) AS fine_ps
FROM late
GROUP BY br_cd
ORDER BY br_cd;
