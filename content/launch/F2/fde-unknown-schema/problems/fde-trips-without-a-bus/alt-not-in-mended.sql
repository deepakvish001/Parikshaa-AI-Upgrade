SELECT buscd, COUNT(*) AS trips, MAX(tdt) AS last_day
FROM TRIP_LOG
WHERE buscd NOT IN (SELECT flt_no FROM BUS_MST WHERE flt_no IS NOT NULL)
  AND buscd IS NOT NULL
GROUP BY buscd
ORDER BY trips DESC, buscd;
