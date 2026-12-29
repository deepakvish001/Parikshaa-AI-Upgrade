SELECT t.buscd, COUNT(*) AS trips, MAX(t.tdt) AS last_day
FROM TRIP_LOG t
LEFT JOIN BUS_MST b ON b.flt_no = t.buscd
WHERE b.srno IS NULL
  AND t.buscd IS NOT NULL
GROUP BY t.buscd
ORDER BY trips DESC, t.buscd;
