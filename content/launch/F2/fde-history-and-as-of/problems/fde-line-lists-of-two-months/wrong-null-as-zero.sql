SELECT d.line_no, 'added' AS what, NULL AS old_value, d.plan_code AS new_value
FROM lines_1_dec d
WHERE NOT EXISTS (SELECT 1 FROM lines_1_nov n WHERE n.line_no = d.line_no)
UNION ALL
SELECT n.line_no, 'removed', n.plan_code, NULL
FROM lines_1_nov n
WHERE NOT EXISTS (SELECT 1 FROM lines_1_dec d WHERE d.line_no = n.line_no)
UNION ALL
SELECT n.line_no, 'plan', n.plan_code, d.plan_code
FROM lines_1_nov n
JOIN lines_1_dec d ON d.line_no = n.line_no
WHERE n.plan_code <> d.plan_code
UNION ALL
SELECT n.line_no, 'price', n.monthly_rupees, d.monthly_rupees
FROM lines_1_nov n
JOIN lines_1_dec d ON d.line_no = n.line_no
WHERE COALESCE(n.monthly_rupees, 0) <> COALESCE(d.monthly_rupees, 0)
ORDER BY line_no, what;
