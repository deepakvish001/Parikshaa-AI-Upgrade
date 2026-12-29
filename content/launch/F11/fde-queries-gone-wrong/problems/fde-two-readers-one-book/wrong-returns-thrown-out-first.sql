SELECT s.acc_no, s.mem_no, s.ev_at AS last_at
FROM SCAN_LOG s
JOIN (SELECT acc_no, MAX(ev_at) AS last_at
      FROM SCAN_LOG
      GROUP BY acc_no) x
  ON x.acc_no = s.acc_no AND x.last_at = s.ev_at
WHERE s.ev_cd <> 'R'
  AND NOT EXISTS (SELECT 1 FROM SCAN_LOG t
                  WHERE t.acc_no = s.acc_no AND t.ev_at = s.ev_at
                    AND t.ev_cd <> 'R' AND t.scan_no > s.scan_no)
ORDER BY s.acc_no;
