WITH with_previous AS (
  SELECT log_id, line_no, from_day, plan_code,
         LAG(plan_code) OVER (PARTITION BY line_no ORDER BY from_day, log_id) AS previous_plan,
         ROW_NUMBER() OVER (PARTITION BY line_no, from_day ORDER BY log_id DESC) AS rn
  FROM plan_log
),
change_points AS (
  SELECT line_no, from_day, plan_code,
         LEAD(from_day) OVER (PARTITION BY line_no ORDER BY from_day) AS next_day
  FROM with_previous
  WHERE rn = 1 AND plan_code IS NOT previous_plan
)
SELECT line_no, plan_code, from_day AS first_day, date(next_day, '-1 day') AS last_day
FROM change_points
WHERE plan_code IS NOT NULL
ORDER BY line_no, first_day;
