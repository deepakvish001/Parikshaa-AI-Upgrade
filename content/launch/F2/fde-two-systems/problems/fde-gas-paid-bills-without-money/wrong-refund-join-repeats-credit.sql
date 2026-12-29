WITH stands AS (
  SELECT * FROM bank_stmt AS s
  WHERE NOT EXISTS (SELECT 1 FROM bank_stmt AS v WHERE v.kind = 'RV' AND v.back_to = s.line_no)
),
kept AS (
  SELECT c.for_bill, SUM(c.paise) - SUM(COALESCE(r.paise, 0)) AS paise
  FROM stands AS c LEFT JOIN stands AS r ON r.kind = 'RF' AND r.back_to = c.line_no
  WHERE c.kind = 'CR'
  GROUP BY c.for_bill
)
SELECT b.bill_no, b.state, CASE WHEN b.state = 'PAID' THEN b.bill_paise ELSE 0 END AS should_paise,
       COALESCE(k.paise, 0) AS kept_paise
FROM gas_bill AS b LEFT JOIN kept AS k ON k.for_bill = b.bill_no
WHERE COALESCE(k.paise, 0) <> CASE WHEN b.state = 'PAID' THEN b.bill_paise ELSE 0 END
ORDER BY b.bill_no;
