WITH trip_toll AS (
  SELECT trip_id, SUM(toll_ps) AS toll_ps
  FROM toll_evt
  WHERE trip_id IS NOT NULL
  GROUP BY trip_id
)
SELECT t.van_no,
       COUNT(*) AS trips,
       COALESCE(SUM(t.litres), 0) AS litres,
       COALESCE(SUM(p.toll_ps), 0) AS toll_ps
FROM van_trip t
LEFT JOIN trip_toll p ON p.trip_id = t.trip_id
GROUP BY t.van_no
ORDER BY t.van_no;
