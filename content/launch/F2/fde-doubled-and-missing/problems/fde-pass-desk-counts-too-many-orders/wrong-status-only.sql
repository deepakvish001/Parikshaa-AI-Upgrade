WITH steps AS (
  SELECT dairy_cd, st_cd,
         LAG(st_cd) OVER (PARTITION BY van_no ORDER BY sent_at, try_id) AS prev_st
  FROM pass_try
)
SELECT dairy_cd, COUNT(*) AS tries,
       SUM(CASE WHEN prev_st <> 'PAID' THEN 0 ELSE 1 END) AS orders,
       SUM(st_cd = 'PAID') AS paid_orders
FROM steps
GROUP BY dairy_cd
ORDER BY dairy_cd;
