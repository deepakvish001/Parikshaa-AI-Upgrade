SELECT m.van_no, s.seen_at, s.src_cd, s.place_tx
FROM van_mst m
LEFT JOIN (
  SELECT v.* FROM van_sight v
  JOIN (SELECT van_no, MAX(seen_at) AS last_at FROM van_sight GROUP BY van_no) l
    ON l.van_no = v.van_no AND l.last_at = v.seen_at
) s ON s.van_no = m.van_no
WHERE m.live_fl = 'Y'
ORDER BY m.van_no, s.row_id;
