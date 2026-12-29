WITH lastday AS (
  SELECT date(taken_at, '-1 day') AS last_day, date(taken_at) AS export_day FROM export_info
),
cal AS (
  SELECT last_day, export_day, date(export_day, 'weekday 0', '-6 days') AS monday FROM lastday
),
visits AS (
  SELECT DISTINCT gym_code, member_no, date(swiped_at) AS day FROM door_log
),
tile AS (
  SELECT g.gym_code,
         CAST(julianday(c.last_day) - julianday(c.monday) AS INTEGER) + 1 AS days,
         COUNT(CASE WHEN v.day >= c.monday AND v.day <= c.last_day THEN 1 END) AS so_far,
         COUNT(CASE WHEN v.day >= date(c.monday, '-7 days')
                     AND v.day <= date(c.last_day, '-7 days') THEN 1 END) AS same_days,
         COUNT(CASE WHEN v.day >= date(c.monday, '-7 days')
                     AND v.day < c.monday THEN 1 END) AS full_week
  FROM gyms g
  CROSS JOIN cal c
  LEFT JOIN visits v ON v.gym_code = g.gym_code
  GROUP BY g.gym_code, c.last_day, c.monday
)
SELECT gym_code, days, so_far, same_days, full_week,
       CASE WHEN so_far > same_days THEN 'up'
            WHEN so_far < same_days THEN 'down'
            ELSE 'same' END AS verdict
FROM tile
ORDER BY gym_code;
