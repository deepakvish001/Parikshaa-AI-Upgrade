WITH events AS (
  SELECT plaza_cd, veh_no, crossed_at, toll_ps, COUNT(*) AS n_rows
  FROM evt_in
  GROUP BY plaza_cd, veh_no, crossed_at, toll_ps
)
SELECT plaza_cd, date(crossed_at) AS day, COUNT(*) AS crossings, SUM(n_rows - 1) AS copies, SUM(toll_ps) AS toll_ps
FROM events
GROUP BY plaza_cd, date(crossed_at)
ORDER BY plaza_cd, day;
