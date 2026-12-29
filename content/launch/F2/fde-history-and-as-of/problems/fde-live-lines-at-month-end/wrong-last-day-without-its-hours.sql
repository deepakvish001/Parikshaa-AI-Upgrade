WITH seen AS (
  SELECT m.month, s.line_no, s.status,
         ROW_NUMBER() OVER (PARTITION BY m.month, s.line_no ORDER BY s.changed_at DESC, s.log_id DESC) AS rn
  FROM report_months m
  JOIN line_status_log s ON s.changed_at <= date(m.month || '-01', '+1 month', '-1 day')
)
SELECT m.month,
       COUNT(CASE WHEN x.status = 'live' THEN 1 END) AS live,
       COUNT(CASE WHEN x.status = 'paused' THEN 1 END) AS paused,
       COUNT(CASE WHEN x.status = 'closed' THEN 1 END) AS closed
FROM report_months m
LEFT JOIN seen x ON x.month = m.month AND x.rn = 1
GROUP BY m.month
ORDER BY m.month;
