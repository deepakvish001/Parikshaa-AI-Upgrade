WITH RECURSIVE per_day AS (
  SELECT DATE(iss_at, '-240 minutes') AS day, COUNT(*) AS issues
  FROM DSL_ISS
  WHERE iss_at > '1900-01-02'
  GROUP BY 1
),
with_next AS (
  SELECT day, issues, LEAD(day) OVER (ORDER BY day) AS next_day FROM per_day
),
filled(day, issues, next_day) AS (
  SELECT day, issues, next_day FROM with_next
  UNION ALL
  SELECT DATE(day, '+1 day'), 0, next_day
  FROM filled
  WHERE DATE(day, '+1 day') < next_day
)
SELECT day, issues FROM filled ORDER BY day;
