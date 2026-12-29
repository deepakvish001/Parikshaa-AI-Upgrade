WITH signed AS (
  SELECT COALESCE(second.for_bill, first.for_bill, s.for_bill) AS bill_no,
         CASE s.kind
           WHEN 'CR' THEN s.paise
           WHEN 'RF' THEN -s.paise
           ELSE CASE first.kind WHEN 'CR' THEN -first.paise ELSE first.paise END
         END AS paise
  FROM bank_stmt AS s
  LEFT JOIN bank_stmt AS first ON first.line_no = s.back_to
  LEFT JOIN bank_stmt AS second ON second.line_no = first.back_to
)
SELECT b.bill_no, b.state,
       CASE b.state WHEN 'PAID' THEN b.bill_paise ELSE 0 END AS should_paise,
       COALESCE(SUM(g.paise), 0) AS kept_paise
FROM gas_bill AS b
LEFT JOIN signed AS g ON g.bill_no = b.bill_no
GROUP BY b.bill_no, b.state, b.bill_paise
HAVING COALESCE(SUM(g.paise), 0) <> CASE b.state WHEN 'PAID' THEN b.bill_paise ELSE 0 END
ORDER BY b.bill_no;
