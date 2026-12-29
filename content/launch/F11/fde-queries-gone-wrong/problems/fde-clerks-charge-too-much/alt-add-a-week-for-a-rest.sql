WITH late AS (
  SELECT b.br_cd, b.price_ps, m.week_ps,
         CAST(julianday(b.ret_on) - julianday(b.due_on) AS INTEGER) AS days
  FROM RTN_BK b
  JOIN RATE_MST m ON m.cat_cd = b.cat_cd
  WHERE b.ret_on > b.due_on
),
fined AS (
  SELECT br_cd, price_ps,
         (days / 7 + CASE WHEN days % 7 > 0 THEN 1 ELSE 0 END) * week_ps AS fine_ps
  FROM late
)
SELECT br_cd, COUNT(*) AS late_books,
       SUM(MIN(fine_ps, COALESCE(price_ps, fine_ps))) AS fine_ps
FROM fined
GROUP BY br_cd
ORDER BY br_cd;
