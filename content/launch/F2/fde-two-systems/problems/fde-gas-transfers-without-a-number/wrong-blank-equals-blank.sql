WITH by_ref AS MATERIALIZED (
  SELECT r.rcpt_no, MIN(b.line_no) AS line_no
  FROM receipt AS r
  JOIN bank_credit AS b ON b.pay_ref = r.pay_ref
  GROUP BY r.rcpt_no
),
candidate AS (
  SELECT r.rcpt_no, b.line_no,
         COUNT(*) OVER (PARTITION BY r.rcpt_no) AS lines_for_receipt,
         COUNT(*) OVER (PARTITION BY b.line_no) AS receipts_for_line
  FROM receipt AS r
  JOIN bank_credit AS b
    ON b.paise = r.paise
   AND b.val_dt BETWEEN r.rcpt_dt AND DATE(r.rcpt_dt, '+3 days')
  WHERE r.rcpt_no NOT IN (SELECT rcpt_no FROM by_ref)
    AND b.line_no NOT IN (SELECT line_no FROM by_ref)
),
second_pass AS (
  SELECT rcpt_no,
         MAX(CASE WHEN lines_for_receipt = 1 AND receipts_for_line = 1 THEN line_no END) AS line_no
  FROM candidate
  GROUP BY rcpt_no
)
SELECT r.rcpt_no,
       COALESCE(f.line_no, s.line_no) AS line_no,
       CASE WHEN f.line_no IS NOT NULL THEN 'reference'
            WHEN s.line_no IS NOT NULL THEN 'amount and date'
            WHEN s.rcpt_no IS NOT NULL THEN 'check by hand'
            ELSE 'not at the bank' END AS how
FROM receipt AS r
LEFT JOIN by_ref AS f ON f.rcpt_no = r.rcpt_no
LEFT JOIN second_pass AS s ON s.rcpt_no = r.rcpt_no
ORDER BY r.rcpt_no;
