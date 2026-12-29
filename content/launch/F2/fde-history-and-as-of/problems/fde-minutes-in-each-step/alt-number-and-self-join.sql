WITH numbered AS (
  SELECT request_id, step, strftime('%s', moved_at) / 60 AS minute,
         ROW_NUMBER() OVER (PARTITION BY request_id ORDER BY moved_at, log_id) AS nr
  FROM request_log
  WHERE moved_at <= (SELECT now_at FROM report_now)
),
per_request AS (
  SELECT a.request_id, a.step,
         SUM(COALESCE(b.minute, (SELECT strftime('%s', now_at) / 60 FROM report_now)) - a.minute) AS minutes
  FROM numbered a
  LEFT JOIN numbered b ON b.request_id = a.request_id AND b.nr = a.nr + 1
  WHERE a.step IN ('asked', 'survey', 'cable', 'customer')
  GROUP BY a.request_id, a.step
)
SELECT step, COUNT(*) AS requests, SUM(minutes) AS total_minutes, SUM(minutes) / COUNT(*) AS minutes_per_request
FROM per_request
GROUP BY step
ORDER BY total_minutes DESC, step;
