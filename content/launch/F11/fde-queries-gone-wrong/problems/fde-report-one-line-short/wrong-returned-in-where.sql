SELECT b.br_cd, k.band_no, COUNT(i.iss_no) AS books
FROM BR_MST b
CROSS JOIN BAND_MST k
CROSS JOIN RUN_DAY d
LEFT JOIN ISSUE_REG i ON i.br_cd = b.br_cd
                     AND julianday(d.run_on) - julianday(i.due_on) >= k.from_day
                     AND (k.to_day IS NULL OR julianday(d.run_on) - julianday(i.due_on) <= k.to_day)
WHERE b.open_fl = 'Y'
  AND i.ret_on IS NULL
GROUP BY b.br_cd, k.band_no
ORDER BY b.br_cd, k.band_no;
