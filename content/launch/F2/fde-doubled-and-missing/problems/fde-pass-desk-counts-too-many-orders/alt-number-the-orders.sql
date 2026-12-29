WITH steps AS (
  SELECT *,
         LAG(st_cd) OVER (PARTITION BY van_no ORDER BY sent_at, try_id) AS prev_st,
         LAG(datetime(sent_at, '+15 minutes')) OVER (PARTITION BY van_no ORDER BY sent_at, try_id) AS retry_until
  FROM pass_try
),
numbered AS (
  SELECT *,
         SUM(prev_st IS NULL OR prev_st = 'PAID' OR sent_at > retry_until)
           OVER (PARTITION BY van_no ORDER BY sent_at, try_id) AS order_no
  FROM steps
),
real_orders AS (
  SELECT dairy_cd, van_no, order_no, COUNT(*) AS n_tries, MAX(st_cd = 'PAID') AS is_paid
  FROM numbered
  GROUP BY dairy_cd, van_no, order_no
)
SELECT dairy_cd, SUM(n_tries) AS tries, COUNT(*) AS orders, SUM(is_paid) AS paid_orders
FROM real_orders
GROUP BY dairy_cd
ORDER BY dairy_cd;
