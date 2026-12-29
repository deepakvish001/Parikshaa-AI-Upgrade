WITH cons AS (
  SELECT cons_no, cons_name, LTRIM(SUBSTR(cons_no, 4, LENGTH(cons_no) - 5), '0') AS id_key FROM cons_mast
),
bare AS (
  SELECT line_no, payer_ref, paise, UPPER(REPLACE(REPLACE(REPLACE(payer_ref, ' ', ''), '/', ''), '-', '')) AS t FROM autopay_in
),
no_ga AS (SELECT line_no, payer_ref, paise, CASE WHEN t LIKE 'GA%' THEN SUBSTR(t, 3) ELSE t END AS t FROM bare)
SELECT b.line_no, b.payer_ref, c.cons_no, c.cons_name, b.paise
FROM no_ga AS b LEFT JOIN cons AS c ON c.id_key = LTRIM(RTRIM(b.t, 'CD'), '0')
ORDER BY b.line_no, c.cons_no;
