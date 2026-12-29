WITH bare AS (
  SELECT line_no, payer_ref, paise,
         REPLACE(REPLACE(REPLACE(UPPER(payer_ref), ' ', ''), '/', ''), '-', '') AS t
  FROM autopay_in
),
body AS (
  SELECT line_no, payer_ref, paise,
         CASE WHEN t GLOB 'GA*' THEN SUBSTR(t, 3) ELSE t END AS t
  FROM bare
),
parts AS (
  SELECT line_no, payer_ref, paise,
         CASE WHEN t GLOB '*[CD]' THEN SUBSTR(t, 1, LENGTH(t) - 1) ELSE t END AS digits,
         CASE WHEN t GLOB '*C' THEN 'C' ELSE 'D' END AS letter
  FROM body
),
ours AS (
  SELECT line_no, payer_ref, paise,
         CASE WHEN digits <> '' AND digits NOT GLOB '*[^0-9]*'
              THEN 'GA/' || printf('%05d', CAST(digits AS INTEGER)) || '/' || letter END AS cons_no
  FROM parts
)
SELECT o.line_no, o.payer_ref, c.cons_no, c.cons_name, o.paise
FROM ours AS o
LEFT JOIN cons_mast AS c ON c.cons_no = o.cons_no
ORDER BY o.line_no;
