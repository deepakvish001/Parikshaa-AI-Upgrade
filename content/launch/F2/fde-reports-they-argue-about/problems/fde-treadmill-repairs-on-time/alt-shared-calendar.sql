WITH RECURSIVE cal(day) AS (
  SELECT date(MIN(reported_at)) FROM tickets
  UNION ALL
  SELECT date(day, '+1 day') FROM cal WHERE day < '2026-06-30'
),
shifts AS (
  SELECT strftime('%s', c.day || ' ' || h.from_time) / 60 AS a,
         strftime('%s', c.day || ' ' || h.to_time) / 60 AS b
  FROM cal c
  JOIN work_hours h ON h.day_no = strftime('%w', c.day) + 0
  LEFT JOIN holidays o ON o.day = c.day
  WHERE o.day IS NULL
),
clocks AS (
  SELECT ticket_no, urgency, fixed_at,
         strftime('%s', reported_at) / 60 AS a,
         strftime('%s', COALESCE(fixed_at, '2026-06-30 18:00')) / 60 AS b
  FROM tickets
),
summed AS (
  SELECT t.ticket_no, t.urgency, t.fixed_at,
         COALESCE(SUM(MIN(t.b, s.b) - MAX(t.a, s.a)), 0) AS worked
  FROM clocks t
  LEFT JOIN shifts s ON s.a < t.b AND s.b > t.a
  GROUP BY t.ticket_no, t.urgency, t.fixed_at
)
SELECT ticket_no, worked AS worked_minutes,
       CASE WHEN worked > (SELECT work_minutes FROM promises p WHERE p.urgency = s.urgency) THEN 'missed'
            WHEN fixed_at IS NOT NULL THEN 'met'
            ELSE 'running' END AS result
FROM summed s
ORDER BY ticket_no;
