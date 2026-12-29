WITH steps AS (
  SELECT line_no, change_id, changed_on, old_plan, new_plan,
         LEAD(changed_on, 1, '9999-12-31') OVER w AS next_on,
         ROW_NUMBER() OVER w AS nr
  FROM plan_changes
  WINDOW w AS (PARTITION BY line_no ORDER BY changed_on, change_id)
),
periods AS (
  SELECT line_no, new_plan AS plan_code, changed_on AS from_day, next_on AS until_day FROM steps
  UNION ALL
  SELECT line_no, old_plan, '0000-01-01', changed_on FROM steps WHERE nr = 1
  UNION ALL
  SELECT line_no, plan_code, '0000-01-01', '9999-12-31' FROM lines
  WHERE line_no NOT IN (SELECT line_no FROM plan_changes)
)
SELECT t.test_id, t.line_no, p.plan_code AS plan_then, p.promised_mbps,
       CASE WHEN t.mbps * 5 < p.promised_mbps * 4 THEN 'slow' ELSE 'ok' END AS verdict
FROM speed_tests t
JOIN periods r ON r.line_no = t.line_no AND r.from_day <= t.tested_on AND t.tested_on < r.until_day
JOIN plans p ON p.plan_code = r.plan_code
ORDER BY t.test_id;
