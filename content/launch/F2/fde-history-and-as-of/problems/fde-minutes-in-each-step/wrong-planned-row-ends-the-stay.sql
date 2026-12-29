WITH happened AS (
  SELECT r.log_id, r.request_id, r.moved_at, r.step, n.now_at
  FROM request_log r
  CROSS JOIN report_now n
),
stays AS (
  SELECT request_id, step, moved_at AS from_at,
         LEAD(moved_at, 1, now_at) OVER (PARTITION BY request_id ORDER BY moved_at, log_id) AS until_at
  FROM happened
),
timed AS (
  SELECT request_id, step, (strftime('%s', until_at) - strftime('%s', from_at)) / 60 AS minutes
  FROM stays
  WHERE step NOT IN ('live', 'dropped') AND from_at <= (SELECT now_at FROM report_now)
)
SELECT step, COUNT(DISTINCT request_id) AS requests, SUM(minutes) AS total_minutes,
       SUM(minutes) / COUNT(DISTINCT request_id) AS minutes_per_request
FROM timed
GROUP BY step
ORDER BY total_minutes DESC, step;
