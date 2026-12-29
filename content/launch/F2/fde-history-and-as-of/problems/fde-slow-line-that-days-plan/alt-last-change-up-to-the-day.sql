WITH plan_then AS (
  SELECT t.test_id, t.line_no, t.tested_on, t.mbps,
         COALESCE(
           (SELECT c.new_plan
            FROM plan_changes c
            WHERE c.line_no = t.line_no AND c.changed_on <= t.tested_on
            ORDER BY c.changed_on DESC, c.change_id DESC
            LIMIT 1),
           (SELECT c.old_plan
            FROM plan_changes c
            WHERE c.line_no = t.line_no
            ORDER BY c.changed_on, c.change_id
            LIMIT 1),
           l.plan_code) AS plan_code
  FROM speed_tests t
  JOIN lines l ON l.line_no = t.line_no
)
SELECT t.test_id, t.line_no, t.plan_code AS plan_then, p.promised_mbps,
       CASE WHEN t.mbps * 100 < p.promised_mbps * 80 THEN 'slow' ELSE 'ok' END AS verdict
FROM plan_then t
JOIN plans p ON p.plan_code = t.plan_code
ORDER BY t.test_id;
