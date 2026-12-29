SELECT plaza_cd, date(crossed_at) AS day,
       COUNT(DISTINCT evt_no || ' ' || crossed_at) AS crossings,
       COUNT(*) - COUNT(DISTINCT evt_no || ' ' || crossed_at) AS copies,
       SUM(DISTINCT toll_ps) AS toll_ps
FROM evt_in
GROUP BY plaza_cd, date(crossed_at)
ORDER BY plaza_cd, day;
