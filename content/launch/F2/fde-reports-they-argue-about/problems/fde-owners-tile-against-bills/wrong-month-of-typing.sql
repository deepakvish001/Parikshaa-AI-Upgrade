WITH may AS (
  SELECT *, datetime(bill_day, '+1 day', '+2 hours') AS run_at, desk IS 'TEST' AS is_test
  FROM bills
  WHERE entered_at >= '2026-05-01' AND entered_at < '2026-06-01'
),
marked AS (
  SELECT *,
         entered_at < run_at AND (voided_at IS NULL OR voided_at >= run_at) AS seen,
         NOT is_test AND voided_at IS NULL AS is_real
  FROM may
),
parts AS (
  SELECT gym_code,
         SUM(CASE WHEN seen AND is_test THEN paise ELSE 0 END) AS tests,
         SUM(CASE WHEN seen AND NOT is_test AND voided_at IS NOT NULL THEN paise ELSE 0 END) AS voided,
         SUM(CASE WHEN is_real AND NOT seen THEN paise ELSE 0 END) AS late,
         SUM(CASE WHEN is_real THEN paise ELSE 0 END) AS rebuilt
  FROM marked
  GROUP BY gym_code
)
SELECT g.gym_code,
       t.shown_paise AS shown,
       COALESCE(p.tests, 0) AS tests,
       COALESCE(p.voided, 0) AS voided,
       COALESCE(p.late, 0) AS late,
       COALESCE(p.rebuilt, 0) AS rebuilt,
       t.shown_paise - COALESCE(p.tests, 0) - COALESCE(p.voided, 0) + COALESCE(p.late, 0)
         - COALESCE(p.rebuilt, 0) AS unexplained
FROM gyms g
LEFT JOIN tile t ON t.gym_code = g.gym_code
LEFT JOIN parts p ON p.gym_code = g.gym_code
ORDER BY g.gym_code;
