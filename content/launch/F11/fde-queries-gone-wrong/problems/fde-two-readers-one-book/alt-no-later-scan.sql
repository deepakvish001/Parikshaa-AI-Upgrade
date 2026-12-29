WITH last_minute AS (
  SELECT acc_no, MAX(ev_at) AS last_at
  FROM SCAN_LOG
  GROUP BY acc_no
),
last_scan AS (
  SELECT MAX(s.scan_no) AS scan_no
  FROM last_minute m
  JOIN SCAN_LOG s ON s.acc_no = m.acc_no AND s.ev_at = m.last_at
  GROUP BY m.acc_no
)
SELECT s.acc_no, s.mem_no, s.ev_at AS last_at
FROM last_scan x
JOIN SCAN_LOG s ON s.scan_no = x.scan_no
WHERE s.ev_cd <> 'R'
ORDER BY s.acc_no;
