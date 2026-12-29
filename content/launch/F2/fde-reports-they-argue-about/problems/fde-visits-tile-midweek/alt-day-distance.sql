WITH visits AS (
  SELECT gym_code, member_no,
         CAST(julianday(date(e.taken_at, '-1 day')) - julianday(date(d.swiped_at)) AS INTEGER) AS ago
  FROM door_log d CROSS JOIN export_info e
  GROUP BY gym_code, member_no, ago
),
span AS (
  SELECT (CAST(strftime('%w', taken_at, '-1 day') AS INTEGER) + 6) % 7 + 1 AS days FROM export_info
)
SELECT g.gym_code, s.days,
       (SELECT COUNT(*) FROM visits v WHERE v.gym_code = g.gym_code AND v.ago BETWEEN 0 AND s.days - 1) AS so_far,
       (SELECT COUNT(*) FROM visits v WHERE v.gym_code = g.gym_code AND v.ago BETWEEN 7 AND s.days + 6) AS same_days,
       (SELECT COUNT(*) FROM visits v WHERE v.gym_code = g.gym_code AND v.ago BETWEEN s.days AND s.days + 6) AS full_week,
       CASE (SELECT sign(SUM(CASE WHEN v.ago < s.days THEN 1 ELSE -1 END)) FROM visits v
             WHERE v.gym_code = g.gym_code
               AND (v.ago BETWEEN 0 AND s.days - 1 OR v.ago BETWEEN 7 AND s.days + 6))
         WHEN 1 THEN 'up' WHEN -1 THEN 'down' ELSE 'same' END AS verdict
FROM gyms g CROSS JOIN span s
ORDER BY g.gym_code;
