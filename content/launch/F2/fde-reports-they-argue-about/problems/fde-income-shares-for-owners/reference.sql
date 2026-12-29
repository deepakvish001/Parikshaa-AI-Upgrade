WITH sums AS (
  SELECT gym, line, COALESCE(SUM(paise), 0) AS paise
  FROM bills
  GROUP BY gym, line
),
shares AS (
  SELECT gym, line, paise,
         SUM(paise) OVER (PARTITION BY gym) AS total
  FROM sums
),
cut AS (
  SELECT gym, line, paise, total,
         100 * paise / total AS floor_pct,
         100 * paise % total AS rest
  FROM shares
),
turns AS (
  SELECT gym, line, paise, total, floor_pct,
         SUM(floor_pct) OVER (PARTITION BY gym) AS floors,
         ROW_NUMBER() OVER (PARTITION BY gym ORDER BY rest DESC, paise DESC, line) AS turn
  FROM cut
)
SELECT gym, line, paise,
       CASE WHEN total = 0 THEN 0
            ELSE floor_pct + (CASE WHEN turn <= 100 - floors THEN 1 ELSE 0 END) END AS pct
FROM turns
ORDER BY gym, paise DESC, line;
