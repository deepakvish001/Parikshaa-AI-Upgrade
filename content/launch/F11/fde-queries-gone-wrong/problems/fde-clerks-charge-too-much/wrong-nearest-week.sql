WITH late AS (
  SELECT b.br_cd, b.price_ps, m.week_ps,
         CAST(julianday(b.ret_on) - julianday(b.due_on) AS INTEGER) AS days
  FROM RTN_BK b
  JOIN RATE_MST m ON m.cat_cd = b.cat_cd
  WHERE b.ret_on > b.due_on
),
fined AS (
  SELECT br_cd, price_ps, CAST(ROUND(days / 7.0) AS INTEGER) * week_ps AS fine_ps
  FROM late
)
SELECT br_cd, COUNT(*) AS late_books,
       SUM(CASE WHEN fine_ps > price_ps THEN price_ps ELSE fine_ps END) AS fine_ps
FROM fined
GROUP BY br_cd
ORDER BY br_cd;
