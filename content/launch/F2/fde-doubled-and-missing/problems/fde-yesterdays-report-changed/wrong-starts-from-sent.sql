WITH v AS (
  SELECT *, date(crossed_at) AS day, datetime(date(crossed_at), '+1 day', '+6 hours') AS mailed_at
  FROM crs_ver
),
sent AS (
  SELECT plaza_cd, day, COUNT(*) AS sent_n, SUM(toll_ps) AS sent_ps
  FROM v
  WHERE st_cd = 'LIVE' AND recv_at <= mailed_at
    AND NOT EXISTS (SELECT 1 FROM crs_ver n WHERE n.evt_id = v.evt_id AND n.rev > v.rev AND n.recv_at <= v.mailed_at)
  GROUP BY plaza_cd, day
),
cur AS (
  SELECT plaza_cd, day, COUNT(*) AS now_n, SUM(toll_ps) AS now_ps
  FROM v
  WHERE st_cd = 'LIVE'
    AND NOT EXISTS (SELECT 1 FROM crs_ver n WHERE n.evt_id = v.evt_id AND n.rev > v.rev)
  GROUP BY plaza_cd, day
)
SELECT s.plaza_cd, s.day, s.sent_n, s.sent_ps, COALESCE(c.now_n, 0) AS now_n, COALESCE(c.now_ps, 0) AS now_ps
FROM sent s
LEFT JOIN cur c ON c.plaza_cd = s.plaza_cd AND c.day = s.day
WHERE s.sent_n <> COALESCE(c.now_n, 0) OR s.sent_ps <> COALESCE(c.now_ps, 0)
ORDER BY s.day, s.plaza_cd;
