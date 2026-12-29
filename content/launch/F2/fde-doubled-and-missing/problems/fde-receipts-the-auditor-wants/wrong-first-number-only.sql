WITH known AS (
  SELECT booth_cd, rcpt_no FROM rcpt
  UNION
  SELECT booth_cd, rcpt_no FROM rcpt_void
)
SELECT k.booth_cd, k.rcpt_no + 1 AS from_no, k.rcpt_no + 1 AS to_no, 1 AS missing
FROM known k
WHERE NOT EXISTS (SELECT 1 FROM known n WHERE n.booth_cd = k.booth_cd AND n.rcpt_no = k.rcpt_no + 1)
  AND k.rcpt_no < (SELECT MAX(m.rcpt_no) FROM known m WHERE m.booth_cd = k.booth_cd)
ORDER BY k.booth_cd, from_no;
