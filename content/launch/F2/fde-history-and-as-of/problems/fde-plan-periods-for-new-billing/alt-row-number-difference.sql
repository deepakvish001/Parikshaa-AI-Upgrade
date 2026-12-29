WITH clean AS (
  SELECT line_no, from_day, COALESCE(plan_code, '') AS plan_code
  FROM plan_log
  WHERE log_id IN (SELECT MAX(log_id) FROM plan_log GROUP BY line_no, from_day)
),
numbered AS (
  SELECT line_no, from_day, plan_code,
         ROW_NUMBER() OVER (PARTITION BY line_no ORDER BY from_day)
         - ROW_NUMBER() OVER (PARTITION BY line_no, plan_code ORDER BY from_day) AS grp
  FROM clean
),
stretches AS (
  SELECT line_no, plan_code, MIN(from_day) AS first_day
  FROM numbered
  GROUP BY line_no, plan_code, grp
),
closed AS (
  SELECT line_no, plan_code, first_day,
         date(LEAD(first_day) OVER (PARTITION BY line_no ORDER BY first_day), '-1 day') AS last_day
  FROM stretches
)
SELECT line_no, plan_code, first_day, last_day
FROM closed
WHERE plan_code <> ''
ORDER BY line_no, first_day;
