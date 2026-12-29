SELECT van_no,
       COUNT(*) AS trips,
       COALESCE(SUM(litres), 0) AS litres,
       SUM(COALESCE((SELECT SUM(e.toll_ps) FROM toll_evt e WHERE e.trip_id = t.trip_id), 0)) AS toll_ps
FROM van_trip t
GROUP BY van_no
ORDER BY van_no;
