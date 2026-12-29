WITH paid AS (
  SELECT DISTINCT substr(replace(replace(phone, '-', ''), ' ', ''), -10) AS person,
         date(paid_on, 'start of month') AS month
  FROM fee_receipts
  WHERE paise <> 0 AND phone IS NOT NULL AND phone <> ''
),
firsts AS (
  SELECT person, MIN(month) AS m0 FROM paid GROUP BY person
),
person_line AS (
  SELECT m0,
         EXISTS (SELECT 1 FROM paid p WHERE p.person = f.person AND p.month = date(f.m0, '+1 month')) AS a1,
         EXISTS (SELECT 1 FROM paid p WHERE p.person = f.person AND p.month = date(f.m0, '+2 months')) AS a2,
         EXISTS (SELECT 1 FROM paid p WHERE p.person = f.person AND p.month = date(f.m0, '+3 months')) AS a3
  FROM firsts f
)
SELECT substr(m0, 1, 7) AS first_month,
       COUNT(*) AS customers,
       CASE WHEN date(m0, '+1 month') < '2026-07-01' THEN SUM(a1) END AS after_1,
       CASE WHEN date(m0, '+2 months') < '2026-07-01' THEN SUM(a2) END AS after_2,
       CASE WHEN date(m0, '+3 months') < '2026-07-01' THEN SUM(a3) END AS after_3
FROM person_line
GROUP BY m0
ORDER BY m0;
