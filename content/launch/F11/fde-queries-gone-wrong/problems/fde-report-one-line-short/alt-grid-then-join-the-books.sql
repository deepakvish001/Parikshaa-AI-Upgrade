WITH late AS (
  SELECT i.iss_no, i.br_cd,
         CAST(julianday(d.run_on) - julianday(i.due_on) AS INTEGER) AS days
  FROM ISSUE_REG i
  CROSS JOIN RUN_DAY d
  WHERE i.ret_on IS NULL
)
SELECT b.br_cd, k.band_no, COUNT(l.iss_no) AS books
FROM BR_MST b
CROSS JOIN BAND_MST k
LEFT JOIN late l ON l.br_cd = b.br_cd
                AND l.days >= k.from_day
                AND (k.to_day IS NULL OR l.days <= k.to_day)
WHERE b.open_fl = 'Y'
GROUP BY b.br_cd, k.band_no
ORDER BY b.br_cd, k.band_no;
