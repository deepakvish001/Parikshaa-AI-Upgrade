SELECT s.acc_no, s.mem_no, s.ev_at AS last_at
FROM SCAN_LOG s
JOIN (SELECT acc_no, MAX(scan_no) AS scan_no
      FROM SCAN_LOG
      GROUP BY acc_no) x
  ON x.scan_no = s.scan_no
WHERE s.ev_cd <> 'R'
ORDER BY s.acc_no;
