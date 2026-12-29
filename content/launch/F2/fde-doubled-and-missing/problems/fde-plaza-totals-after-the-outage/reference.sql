WITH events AS (
  SELECT plaza_cd, evt_no, crossed_at,
         MAX(toll_ps) AS toll_ps,
         COUNT(*) AS n_rows
  FROM evt_in
  GROUP BY plaza_cd, evt_no, crossed_at
)
SELECT plaza_cd,
       date(crossed_at) AS day,
       COUNT(*) AS crossings,
       SUM(n_rows - 1) AS copies,
       SUM(toll_ps) AS toll_ps
FROM events
GROUP BY plaza_cd, date(crossed_at)
ORDER BY plaza_cd, day;
