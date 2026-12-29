WITH every_line AS (
  SELECT line_no FROM lines_1_nov
  UNION
  SELECT line_no FROM lines_1_dec
),
pairs AS (
  SELECT e.line_no, n.plan_code AS old_plan, d.plan_code AS new_plan,
         n.monthly_rupees AS old_price, d.monthly_rupees AS new_price
  FROM every_line e
  LEFT JOIN lines_1_nov n ON n.line_no = e.line_no
  LEFT JOIN lines_1_dec d ON d.line_no = e.line_no
)
SELECT line_no,
       CASE WHEN old_plan IS NULL THEN 'added' WHEN new_plan IS NULL THEN 'removed'
            WHEN old_plan <> new_plan THEN 'plan' ELSE 'price' END AS what,
       CASE WHEN old_plan IS NOT new_plan THEN old_plan ELSE old_price END AS old_value,
       CASE WHEN old_plan IS NOT new_plan THEN new_plan ELSE new_price END AS new_value
FROM pairs
WHERE old_plan IS NOT new_plan OR old_price IS NOT new_price
ORDER BY line_no, what;
