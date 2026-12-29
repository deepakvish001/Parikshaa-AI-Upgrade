WITH all_routes AS (
  SELECT 'RT_MST' AS tbl, rtno, upd_on FROM RT_MST
  UNION ALL SELECT 'RT_MST_NEW', rtno, upd_on FROM RT_MST_NEW
  UNION ALL SELECT 'RT_2019', rtno, upd_on FROM RT_2019
),
names(tbl) AS (VALUES ('RT_MST'), ('RT_MST_NEW'), ('RT_2019')),
found AS (
  SELECT r.tbl, COUNT(DISTINCT t.rtno) AS n
  FROM TRIP_LOG t
  JOIN (SELECT DISTINCT tbl, rtno FROM all_routes) r ON r.rtno = t.rtno
  WHERE tdt > (SELECT DATE(MAX(tdt), '-30 days') FROM TRIP_LOG)
  GROUP BY r.tbl
)
SELECT n.tbl, COUNT(a.rtno) AS rows_ct, MAX(a.upd_on) AS last_change,
       COALESCE(f.n, 0) AS trips_found
FROM names n
LEFT JOIN all_routes a ON a.tbl = n.tbl
LEFT JOIN found f ON f.tbl = n.tbl
GROUP BY n.tbl, f.n
ORDER BY trips_found DESC, last_change DESC, n.tbl;
