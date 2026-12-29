SELECT t.buscd, COUNT(*) AS trips, MAX(t.tdt) AS last_day
FROM TRIP_LOG t
WHERE t.buscd IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM BUS_MST b WHERE b.flt_no = t.buscd)
GROUP BY t.buscd
ORDER BY trips DESC, t.buscd;
