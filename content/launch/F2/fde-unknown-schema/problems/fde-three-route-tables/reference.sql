WITH recent AS (
  SELECT rtno
  FROM TRIP_LOG
  WHERE tdt >= (SELECT DATE(MAX(tdt), '-29 days') FROM TRIP_LOG)
)
SELECT 'RT_MST' AS tbl, COUNT(*) AS rows_ct, MAX(upd_on) AS last_change,
       (SELECT COUNT(*) FROM recent WHERE rtno IN (SELECT rtno FROM RT_MST)) AS trips_found
FROM RT_MST
UNION ALL
SELECT 'RT_MST_NEW', COUNT(*), MAX(upd_on),
       (SELECT COUNT(*) FROM recent WHERE rtno IN (SELECT rtno FROM RT_MST_NEW))
FROM RT_MST_NEW
UNION ALL
SELECT 'RT_2019', COUNT(*), MAX(upd_on),
       (SELECT COUNT(*) FROM recent WHERE rtno IN (SELECT rtno FROM RT_2019))
FROM RT_2019
ORDER BY trips_found DESC, last_change DESC, tbl;
