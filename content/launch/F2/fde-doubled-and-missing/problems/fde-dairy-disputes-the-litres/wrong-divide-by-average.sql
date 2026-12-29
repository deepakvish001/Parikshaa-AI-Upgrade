SELECT t.van_no,
       COUNT(DISTINCT t.trip_id) AS trips,
       COALESCE(SUM(t.litres) * COUNT(DISTINCT t.trip_id) / COUNT(*), 0) AS litres,
       COALESCE(SUM(e.toll_ps), 0) AS toll_ps
FROM van_trip t
LEFT JOIN toll_evt e ON e.trip_id = t.trip_id
GROUP BY t.van_no
ORDER BY t.van_no;
