WITH one_per_day AS (
  SELECT line_no, from_day, plan_code,
         ROW_NUMBER() OVER (PARTITION BY line_no, from_day ORDER BY log_id DESC) AS rn
  FROM plan_log
),
starts AS (
  SELECT line_no, plan_code, MIN(from_day) AS first_day
  FROM one_per_day
  WHERE rn = 1
  GROUP BY line_no, plan_code
),
closed AS (
  SELECT line_no, plan_code, first_day,
         LEAD(first_day) OVER (PARTITION BY line_no ORDER BY first_day) AS next_day
  FROM starts
)
SELECT line_no, plan_code, first_day, date(next_day, '-1 day') AS last_day
FROM closed
WHERE plan_code IS NOT NULL
ORDER BY line_no, first_day;
