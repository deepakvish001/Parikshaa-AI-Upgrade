WITH open_rcpt AS MATERIALIZED (
  SELECT * FROM receipt AS r
  WHERE NOT EXISTS (SELECT 1 FROM bank_credit AS b WHERE b.pay_ref = r.pay_ref AND b.pay_ref <> '')
),
open_line AS MATERIALIZED (
  SELECT * FROM bank_credit AS b
  WHERE NOT EXISTS (SELECT 1 FROM receipt AS r WHERE r.pay_ref = b.pay_ref AND r.pay_ref <> '')
),
pair AS MATERIALIZED (
  SELECT r.rcpt_no, b.line_no
  FROM open_rcpt AS r JOIN open_line AS b ON b.paise = r.paise
  WHERE JULIANDAY(b.val_dt) - JULIANDAY(r.rcpt_dt) IN (0, 1, 2, 3)
),
single_rcpt AS (SELECT rcpt_no, MIN(line_no) AS line_no FROM pair GROUP BY rcpt_no HAVING COUNT(*) = 1),
single_line AS (SELECT line_no FROM pair GROUP BY line_no HAVING COUNT(*) = 1)
SELECT r.rcpt_no, b.line_no, 'reference' AS how
FROM receipt AS r JOIN bank_credit AS b ON b.pay_ref = r.pay_ref AND r.pay_ref <> ''
UNION ALL
SELECT rcpt_no, line_no, 'amount and date' FROM single_rcpt WHERE line_no IN (SELECT line_no FROM single_line)
UNION ALL
SELECT DISTINCT rcpt_no, NULL, 'check by hand' FROM pair
WHERE rcpt_no NOT IN (SELECT rcpt_no FROM single_rcpt WHERE line_no IN (SELECT line_no FROM single_line))
UNION ALL
SELECT rcpt_no, NULL, 'not at the bank' FROM open_rcpt WHERE rcpt_no NOT IN (SELECT rcpt_no FROM pair)
ORDER BY rcpt_no;
