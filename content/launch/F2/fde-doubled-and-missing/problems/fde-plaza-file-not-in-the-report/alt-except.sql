WITH RECURSIVE days(d) AS (
  SELECT from_dt FROM rpt_range
  UNION ALL
  SELECT date(d, '+1 day') FROM days WHERE d < (SELECT to_dt FROM rpt_range)
),
not_here AS (
  SELECT f.feed_cd, days.d AS biz_dt
  FROM feed f CROSS JOIN days
  WHERE days.d >= f.start_dt AND (f.stop_dt IS NULL OR days.d <= f.stop_dt)
  EXCEPT
  SELECT feed_cd, off_dt FROM feed_off
  EXCEPT
  SELECT feed_cd, biz_dt FROM file_in WHERE st_cd = 'OK'
)
SELECT feed_cd, biz_dt,
       CASE WHEN EXISTS (SELECT 1 FROM file_in i WHERE i.feed_cd = n.feed_cd AND i.biz_dt = n.biz_dt)
            THEN 'BAD FILE' ELSE 'NO FILE' END AS what
FROM not_here n
ORDER BY biz_dt, feed_cd;
