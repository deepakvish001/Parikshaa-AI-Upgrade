WITH v AS (
  SELECT *, date(crossed_at) AS day FROM crs_ver
),
f AS (
  SELECT plaza_cd, day, toll_ps,
         (date(recv_at) <= day AND NOT EXISTS (
            SELECT 1 FROM crs_ver n WHERE n.evt_id = v.evt_id AND n.rev > v.rev AND date(n.recv_at) <= v.day)) AS was_in,
         NOT EXISTS (SELECT 1 FROM crs_ver n WHERE n.evt_id = v.evt_id AND n.rev > v.rev) AS is_in
  FROM v
  WHERE st_cd = 'LIVE'
)
SELECT plaza_cd, day, SUM(was_in) AS sent_n, SUM(was_in * toll_ps) AS sent_ps,
       SUM(is_in) AS now_n, SUM(is_in * toll_ps) AS now_ps
FROM f
GROUP BY plaza_cd, day
HAVING SUM(was_in) <> SUM(is_in) OR SUM(was_in * toll_ps) <> SUM(is_in * toll_ps)
ORDER BY day, plaza_cd;
