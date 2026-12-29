SELECT t.buscd, COUNT(*) AS trips,
       (SELECT x.tdt FROM TRIP_LOG x WHERE x.buscd = t.buscd ORDER BY x.tlno DESC LIMIT 1) AS last_day
FROM TRIP_LOG t
WHERE t.buscd IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM BUS_MST b WHERE b.flt_no = t.buscd)
GROUP BY t.buscd
ORDER BY trips DESC, t.buscd;
