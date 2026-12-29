WITH ranked AS (
  SELECT acc_no, mem_no, ev_cd, ev_at,
         ROW_NUMBER() OVER (PARTITION BY acc_no, mem_no
                            ORDER BY ev_at DESC, scan_no DESC) AS rn
  FROM SCAN_LOG
)
SELECT acc_no, mem_no, ev_at AS last_at
FROM ranked
WHERE rn = 1
  AND ev_cd <> 'R'
ORDER BY acc_no, mem_no;
