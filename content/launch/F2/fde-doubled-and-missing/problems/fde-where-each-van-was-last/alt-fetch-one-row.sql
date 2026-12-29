SELECT m.van_no, s.seen_at, s.src_cd, s.place_tx
FROM van_mst m
LEFT JOIN van_sight s ON s.row_id = (
  SELECT x.row_id
  FROM van_sight x
  WHERE x.van_no = m.van_no AND x.seen_at IS NOT NULL
  ORDER BY x.seen_at DESC, x.src_cd = 'B' DESC, x.row_id DESC
  LIMIT 1
)
WHERE m.live_fl = 'Y'
ORDER BY m.van_no;
