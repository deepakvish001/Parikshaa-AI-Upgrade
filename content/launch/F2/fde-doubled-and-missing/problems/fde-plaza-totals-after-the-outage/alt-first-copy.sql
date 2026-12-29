WITH numbered AS (
  SELECT plaza_cd, date(crossed_at) AS day, toll_ps,
         ROW_NUMBER() OVER (PARTITION BY plaza_cd, evt_no, crossed_at ORDER BY row_id) AS copy_no
  FROM evt_in
)
SELECT plaza_cd, day,
       SUM(copy_no = 1) AS crossings,
       SUM(copy_no > 1) AS copies,
       SUM(CASE WHEN copy_no = 1 THEN toll_ps ELSE 0 END) AS toll_ps
FROM numbered
GROUP BY plaza_cd, day
ORDER BY plaza_cd, day;
