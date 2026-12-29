WITH paid AS (
  SELECT substr(replace(replace(phone, ' ', ''), '-', ''), -10) AS person,
         CAST(substr(paid_on, 1, 4) AS INTEGER) * 12 + CAST(substr(paid_on, 6, 2) AS INTEGER) AS idx,
         substr(paid_on, 1, 7) AS month
  FROM fee_receipts
  WHERE paise > 0 AND COALESCE(phone, '') <> ''
),
firsts AS (
  SELECT person, MIN(idx) AS first_idx, MIN(month) AS first_month
  FROM paid
  GROUP BY person
),
steps AS (
  SELECT f.person, f.first_month, f.first_idx, p.idx - f.first_idx AS gap
  FROM firsts f
  JOIN paid p ON p.person = f.person
)
SELECT first_month,
       COUNT(DISTINCT person) AS customers,
       CASE WHEN first_idx + 1 <= 2026 * 12 + 6
            THEN COUNT(DISTINCT CASE WHEN gap = 1 THEN person END) END AS after_1,
       CASE WHEN first_idx + 2 <= 2026 * 12 + 6
            THEN COUNT(DISTINCT CASE WHEN gap = 2 THEN person END) END AS after_2,
       CASE WHEN first_idx + 3 <= 2026 * 12 + 6
            THEN COUNT(DISTINCT CASE WHEN gap = 3 THEN person END) END AS after_3
FROM steps
GROUP BY first_month, first_idx
ORDER BY first_month;
