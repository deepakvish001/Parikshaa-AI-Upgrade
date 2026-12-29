WITH clean AS (
  SELECT gym, NULLIF(NULLIF(lower(trim(source)), ''), 'others') AS src, fee_paise
  FROM joinings
),
ranked AS (
  SELECT gym, src, COUNT(*) AS n, SUM(fee_paise) AS fee,
         ROW_NUMBER() OVER (PARTITION BY gym ORDER BY COUNT(*) DESC, SUM(fee_paise) DESC, src) AS place
  FROM clean
  WHERE src IS NOT NULL
  GROUP BY gym, src
),
top AS (
  SELECT gym, place, src, n, fee FROM ranked WHERE place <= 3
),
totals AS (
  SELECT gym, COUNT(*) AS n, SUM(fee_paise) AS fee FROM joinings GROUP BY gym
)
SELECT gym, place, src AS source, n AS joinings, fee AS fee_paise FROM top
UNION ALL
SELECT t.gym, 4, 'all others',
       t.n - COALESCE(SUM(p.n), 0),
       t.fee - COALESCE(SUM(p.fee), 0)
FROM totals t
LEFT JOIN top p ON p.gym = t.gym
GROUP BY t.gym, t.n, t.fee
HAVING t.n > COALESCE(SUM(p.n), 0)
ORDER BY 1, 2;
