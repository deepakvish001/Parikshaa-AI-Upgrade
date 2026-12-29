WITH RECURSIVE real AS (
  SELECT DATE(iss_at, '-4 hours') AS day
  FROM DSL_ISS
  WHERE iss_at <> '1900-01-01 00:00'
),
per_day AS (
  SELECT day, COUNT(*) AS issues FROM real GROUP BY day
),
calendar(day, last_day) AS (
  SELECT DATE(MIN(iss_at)), DATE(MAX(iss_at)) FROM DSL_ISS
  WHERE iss_at <> '1900-01-01 00:00' HAVING COUNT(*) > 0
  UNION ALL
  SELECT DATE(day, '+1 day'), last_day FROM calendar WHERE day < last_day
)
SELECT c.day, COALESCE(p.issues, 0) AS issues
FROM calendar c
LEFT JOIN per_day p ON p.day = c.day
ORDER BY c.day;
