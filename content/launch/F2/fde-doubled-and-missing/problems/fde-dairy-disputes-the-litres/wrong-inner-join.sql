SELECT t.van_no, COUNT(*) AS trips, COALESCE(SUM(t.litres), 0) AS litres, SUM(p.toll_ps) AS toll_ps
FROM van_trip t
JOIN (SELECT trip_id, SUM(toll_ps) AS toll_ps FROM toll_evt GROUP BY trip_id) p ON p.trip_id = t.trip_id
GROUP BY t.van_no
ORDER BY t.van_no;
