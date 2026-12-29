SELECT m.van_no, s.seen_at, s.src_cd, s.place_tx
FROM van_mst m
LEFT JOIN van_sight s ON s.row_id = (SELECT MAX(x.row_id) FROM van_sight x WHERE x.van_no = m.van_no AND x.seen_at IS NOT NULL)
WHERE m.live_fl = 'Y'
ORDER BY m.van_no;
