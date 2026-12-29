WITH one_per_day AS (
  SELECT line_no, from_day, plan_code,
         ROW_NUMBER() OVER (PARTITION BY line_no, from_day ORDER BY log_id DESC) AS rn
  FROM plan_log
),
plans_only AS (
  SELECT line_no, from_day, plan_code,
         LAG(plan_code) OVER (PARTITION BY line_no ORDER BY from_day) AS previous_plan
  FROM one_per_day
  WHERE rn = 1 AND plan_code IS NOT NULL
),
points AS (
  SELECT line_no, from_day, plan_code FROM plans_only WHERE plan_code IS NOT previous_plan
  UNION ALL
  SELECT line_no, from_day, NULL FROM one_per_day WHERE rn = 1 AND plan_code IS NULL
),
closed AS (
  SELECT line_no, plan_code, from_day,
         LEAD(from_day) OVER (PARTITION BY line_no ORDER BY from_day) AS next_day
  FROM points
)
SELECT line_no, plan_code, from_day AS first_day, date(next_day, '-1 day') AS last_day
FROM closed
WHERE plan_code IS NOT NULL
ORDER BY line_no, first_day;
