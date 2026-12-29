WITH steps AS (
  SELECT dairy_cd, st_cd, sent_at,
         LAG(st_cd) OVER w AS prev_st,
         LAG(sent_at) OVER w AS prev_at
  FROM pass_try
  WINDOW w AS (PARTITION BY van_no ORDER BY sent_at, try_id)
)
SELECT dairy_cd,
       COUNT(*) AS tries,
       SUM(CASE
             WHEN prev_st <> 'PAID'
              AND strftime('%s', sent_at) - strftime('%s', prev_at) <= 15 * 60 THEN 0
             ELSE 1
           END) AS orders,
       SUM(st_cd = 'PAID') AS paid_orders
FROM steps
GROUP BY dairy_cd
ORDER BY dairy_cd;
