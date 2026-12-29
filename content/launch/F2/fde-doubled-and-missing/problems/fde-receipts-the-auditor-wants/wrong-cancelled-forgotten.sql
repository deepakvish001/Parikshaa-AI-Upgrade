SELECT booth_cd, rcpt_no + 1 AS from_no, next_no - 1 AS to_no, next_no - rcpt_no - 1 AS missing
FROM (SELECT booth_cd, rcpt_no,
             LEAD(rcpt_no) OVER (PARTITION BY booth_cd ORDER BY rcpt_no) AS next_no
      FROM rcpt)
WHERE next_no > rcpt_no + 1
ORDER BY booth_cd, from_no;
