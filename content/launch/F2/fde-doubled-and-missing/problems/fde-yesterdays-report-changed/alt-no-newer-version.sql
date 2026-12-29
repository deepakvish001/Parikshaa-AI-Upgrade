WITH v AS (
  SELECT *, date(crossed_at) AS day, datetime(date(crossed_at), '+1 day', '+6 hours') AS mailed_at
  FROM crs_ver
),
flags AS (
  SELECT plaza_cd, day, toll_ps,
         (recv_at <= mailed_at AND NOT EXISTS (
            SELECT 1 FROM crs_ver n
            WHERE n.evt_id = v.evt_id AND n.rev > v.rev AND n.recv_at <= v.mailed_at)) AS was_in,
         NOT EXISTS (SELECT 1 FROM crs_ver n WHERE n.evt_id = v.evt_id AND n.rev > v.rev) AS is_in
  FROM v
  WHERE st_cd = 'LIVE'
)
SELECT plaza_cd, day,
       SUM(was_in) AS sent_n, SUM(was_in * toll_ps) AS sent_ps,
       SUM(is_in) AS now_n, SUM(is_in * toll_ps) AS now_ps
FROM flags
GROUP BY plaza_cd, day
HAVING SUM(was_in) <> SUM(is_in) OR SUM(was_in * toll_ps) <> SUM(is_in * toll_ps)
ORDER BY day, plaza_cd;
