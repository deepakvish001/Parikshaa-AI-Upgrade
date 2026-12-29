WITH stands AS (
  SELECT s.kind, s.paise, CASE WHEN s.kind = 'CR' THEN s.line_no ELSE s.back_to END AS cr_line, s.line_no
  FROM bank_stmt AS s WHERE s.kind IN ('CR', 'RF')
),
kept AS (
  SELECT c.for_bill,
         SUM(CASE WHEN EXISTS (SELECT 1 FROM bank_stmt AS v WHERE v.kind = 'RV' AND v.back_to = t.line_no) THEN 0
                  WHEN t.kind = 'CR' THEN t.paise ELSE -t.paise END) AS paise
  FROM stands AS t JOIN bank_stmt AS c ON c.line_no = t.cr_line
  GROUP BY c.for_bill
)
SELECT b.bill_no, b.state, CASE WHEN b.state = 'PAID' THEN b.bill_paise ELSE 0 END AS should_paise, k.paise AS kept_paise
FROM gas_bill AS b JOIN kept AS k ON k.for_bill = b.bill_no
WHERE k.paise <> CASE WHEN b.state = 'PAID' THEN b.bill_paise ELSE 0 END
ORDER BY b.bill_no;
