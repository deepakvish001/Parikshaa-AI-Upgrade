WITH RECURSIVE spans AS (
  SELECT ticket_no, urgency, reported_at, fixed_at,
         COALESCE(fixed_at, '2026-06-30 18:00') AS until_at
  FROM tickets
),
days(ticket_no, reported_at, until_at, day) AS (
  SELECT ticket_no, reported_at, until_at, date(reported_at) FROM spans
  UNION ALL
  SELECT ticket_no, reported_at, until_at, date(day, '+1 day')
  FROM days
  WHERE day < date(until_at)
),
pieces AS (
  SELECT d.ticket_no,
         MAX(d.day || ' ' || h.from_time, d.reported_at) AS from_at,
         MIN(d.day || ' ' || h.to_time, d.until_at) AS to_at
  FROM days d
  JOIN work_hours h
    ON h.day_no = CAST(strftime('%w', d.day) AS INTEGER)
   AND d.day NOT IN (SELECT day FROM holidays)
),
worked AS (
  SELECT ticket_no,
         SUM((strftime('%s', to_at) - strftime('%s', from_at)) / 60) AS minutes
  FROM pieces
  WHERE to_at > from_at
  GROUP BY ticket_no
),
summed AS (
  SELECT s.ticket_no, s.urgency, s.fixed_at, COALESCE(w.minutes, 0) AS worked
  FROM spans s
  LEFT JOIN worked w ON w.ticket_no = s.ticket_no
)
SELECT s.ticket_no,
       s.worked AS worked_minutes,
       CASE WHEN s.worked >= p.work_minutes THEN 'missed'
            WHEN s.fixed_at IS NULL THEN 'running'
            ELSE 'met' END AS result
FROM summed s
JOIN promises p ON p.urgency = s.urgency
ORDER BY s.ticket_no;
