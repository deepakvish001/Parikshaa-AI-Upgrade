WITH ranked AS (
  SELECT van_no, seen_at, src_cd, place_tx,
         ROW_NUMBER() OVER (
           PARTITION BY van_no
           ORDER BY seen_at DESC, CASE src_cd WHEN 'B' THEN 0 ELSE 1 END, row_id DESC
         ) AS rn
  FROM van_sight
  WHERE seen_at IS NOT NULL
)
SELECT m.van_no, r.seen_at, r.src_cd, r.place_tx
FROM van_mst m
LEFT JOIN ranked r ON r.van_no = m.van_no AND r.rn = 1
WHERE m.live_fl = 'Y'
ORDER BY m.van_no;
