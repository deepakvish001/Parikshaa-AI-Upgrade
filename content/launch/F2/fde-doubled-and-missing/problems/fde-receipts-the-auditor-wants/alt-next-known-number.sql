WITH known AS (
  SELECT booth_cd, rcpt_no FROM rcpt
  UNION
  SELECT booth_cd, rcpt_no FROM rcpt_void
),
steps AS (
  SELECT k.booth_cd, k.rcpt_no, MIN(n.rcpt_no) AS next_no
  FROM known k
  JOIN known n ON n.booth_cd = k.booth_cd AND n.rcpt_no > k.rcpt_no
  GROUP BY k.booth_cd, k.rcpt_no
)
SELECT booth_cd, rcpt_no + 1 AS from_no, next_no - 1 AS to_no, next_no - rcpt_no - 1 AS missing
FROM steps
WHERE next_no - rcpt_no > 1
ORDER BY booth_cd, from_no;
