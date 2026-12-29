WITH periods AS (
  SELECT line_no, status, changed_at AS from_at,
         LEAD(changed_at, 1, '9999-12-31') OVER (PARTITION BY line_no ORDER BY changed_at, log_id) AS until_at
  FROM line_status_log
),
ends AS (
  SELECT month, date(month || '-01', '+1 month') AS next_month
  FROM report_months
)
SELECT e.month,
       COALESCE(SUM(p.status = 'live'), 0) AS live,
       COALESCE(SUM(p.status = 'paused'), 0) AS paused,
       COALESCE(SUM(p.status = 'closed'), 0) AS closed
FROM ends e
LEFT JOIN periods p ON p.from_at < e.next_month AND p.until_at >= e.next_month
GROUP BY e.month
ORDER BY e.month;
