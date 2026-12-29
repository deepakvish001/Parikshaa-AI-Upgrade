WITH days AS (
  SELECT DISTINCT date(crossed_at) AS day FROM crs_ver
),
then_known AS (
  SELECT d.day, v.plaza_cd, v.crossed_at, v.toll_ps, v.st_cd,
         ROW_NUMBER() OVER (PARTITION BY d.day, v.evt_id ORDER BY v.rev DESC) AS rn
  FROM days d
  JOIN crs_ver v ON v.recv_at <= datetime(d.day, '+1 day', '+6 hours')
),
now_known AS (
  SELECT plaza_cd, crossed_at, toll_ps, st_cd,
         ROW_NUMBER() OVER (PARTITION BY evt_id ORDER BY rev DESC) AS rn
  FROM crs_ver
),
both_reports AS (
  SELECT plaza_cd, day, 1 AS sent_n, toll_ps AS sent_ps, 0 AS now_n, 0 AS now_ps
  FROM then_known
  WHERE rn = 1 AND st_cd = 'LIVE' AND date(crossed_at) = day
  UNION ALL
  SELECT plaza_cd, date(crossed_at), 0, 0, 1, toll_ps
  FROM now_known
  WHERE rn = 1 AND st_cd = 'LIVE'
)
SELECT plaza_cd, day,
       SUM(sent_n) AS sent_n, SUM(sent_ps) AS sent_ps,
       SUM(now_n) AS now_n, SUM(now_ps) AS now_ps
FROM both_reports
GROUP BY plaza_cd, day
HAVING SUM(sent_n) <> SUM(now_n) OR SUM(sent_ps) <> SUM(now_ps)
ORDER BY day, plaza_cd;
