WITH last_ver AS (
  SELECT *, date(crossed_at) AS day, ROW_NUMBER() OVER (PARTITION BY evt_id ORDER BY rev DESC) AS rn
  FROM crs_ver
),
f AS (
  SELECT plaza_cd, day, toll_ps, recv_at <= datetime(day, '+1 day', '+6 hours') AS was_in
  FROM last_ver
  WHERE rn = 1 AND st_cd = 'LIVE'
)
SELECT plaza_cd, day, SUM(was_in) AS sent_n, SUM(was_in * toll_ps) AS sent_ps,
       COUNT(*) AS now_n, SUM(toll_ps) AS now_ps
FROM f
GROUP BY plaza_cd, day
HAVING SUM(was_in) <> COUNT(*) OR SUM(was_in * toll_ps) <> SUM(toll_ps)
ORDER BY day, plaza_cd;
