WITH RECURSIVE days(d, to_dt) AS (
  SELECT from_dt, to_dt FROM rpt_range
  UNION ALL
  SELECT date(d, '+1 day'), to_dt FROM days WHERE d < to_dt
)
SELECT f.feed_cd, days.d AS biz_dt,
       CASE WHEN COUNT(i.file_id) = 0 THEN 'NO FILE' ELSE 'BAD FILE' END AS what
FROM feed f
JOIN days ON days.d >= f.start_dt AND days.d <= COALESCE(f.stop_dt, days.d)
LEFT JOIN file_in i ON i.feed_cd = f.feed_cd AND date(i.came_at) = days.d
WHERE NOT EXISTS (SELECT 1 FROM feed_off o WHERE o.feed_cd = f.feed_cd AND o.off_dt = days.d)
GROUP BY f.feed_cd, days.d
HAVING COALESCE(SUM(i.st_cd = 'OK'), 0) = 0
ORDER BY biz_dt, f.feed_cd;
