WITH cons AS (
  SELECT cons_no, cons_name, LTRIM(REPLACE(SUBSTR(cons_no, 4), '/', ''), '0') AS id_key FROM cons_mast
),
bank AS (
  SELECT line_no, payer_ref, paise, UPPER(REPLACE(REPLACE(REPLACE(payer_ref, ' ', ''), '/', ''), '-', '')) AS t FROM autopay_in
)
SELECT b.line_no, b.payer_ref, c.cons_no, c.cons_name, b.paise
FROM bank AS b
LEFT JOIN cons AS c ON CASE WHEN SUBSTR(b.t, -1) IN ('C', 'D') THEN b.t ELSE b.t || 'D' END LIKE '%' || c.id_key
ORDER BY b.line_no, c.cons_no;
