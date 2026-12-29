WITH late AS (
  SELECT i.br_cd,
         CAST(julianday(d.run_on) - julianday(i.due_on) AS INTEGER) AS days
  FROM ISSUE_REG i
  CROSS JOIN RUN_DAY d
  WHERE i.ret_on IS NULL
),
counted AS (
  SELECT l.br_cd, k.band_no, COUNT(*) AS books
  FROM late l
  JOIN BAND_MST k ON l.days >= k.from_day AND (k.to_day IS NULL OR l.days <= k.to_day)
  GROUP BY l.br_cd, k.band_no
)
SELECT b.br_cd, k.band_no, COALESCE(c.books, 0) AS books
FROM BR_MST b
CROSS JOIN BAND_MST k
LEFT JOIN counted c ON c.br_cd = b.br_cd AND c.band_no = k.band_no
WHERE b.open_fl = 'Y'
ORDER BY b.br_cd, k.band_no;
