WITH cons AS MATERIALIZED (
  SELECT cons_no, cons_name,
         LTRIM(REPLACE(SUBSTR(cons_no, 4), '/', ''), '0') AS id_key
  FROM cons_mast
),
bare AS (
  SELECT line_no, payer_ref, paise,
         UPPER(REPLACE(REPLACE(REPLACE(payer_ref, ' ', ''), '/', ''), '-', '')) AS t
  FROM autopay_in
),
no_ga AS (
  SELECT line_no, payer_ref, paise,
         CASE WHEN SUBSTR(t, 1, 2) = 'GA' THEN SUBSTR(t, 3) ELSE t END AS t
  FROM bare
),
bank AS (
  SELECT line_no, payer_ref, paise,
         LTRIM(CASE WHEN SUBSTR(t, -1) IN ('C', 'D') THEN t ELSE t || 'D' END, '0') AS id_key
  FROM no_ga
)
SELECT b.line_no, b.payer_ref, c.cons_no, c.cons_name, b.paise
FROM bank AS b
LEFT JOIN cons AS c ON c.id_key = b.id_key
ORDER BY b.line_no;
