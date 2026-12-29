WITH days AS (
  SELECT DISTINCT biz_dt AS d FROM file_in, rpt_range WHERE biz_dt BETWEEN from_dt AND to_dt
)
SELECT f.feed_cd, days.d AS biz_dt,
       CASE WHEN COUNT(i.file_id) = 0 THEN 'NO FILE' ELSE 'BAD FILE' END AS what
FROM feed f
JOIN days ON days.d >= f.start_dt AND days.d <= COALESCE(f.stop_dt, days.d)
LEFT JOIN file_in i ON i.feed_cd = f.feed_cd AND i.biz_dt = days.d
WHERE NOT EXISTS (SELECT 1 FROM feed_off o WHERE o.feed_cd = f.feed_cd AND o.off_dt = days.d)
GROUP BY f.feed_cd, days.d
HAVING COALESCE(SUM(i.st_cd = 'OK'), 0) = 0
ORDER BY biz_dt, f.feed_cd;
