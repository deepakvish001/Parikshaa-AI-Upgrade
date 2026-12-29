WITH may AS (
  SELECT gym_code, paise,
         COALESCE(desk, '') = 'TEST' AS practice,
         voided_at,
         julianday(entered_at) - julianday(bill_day) < 26.0 / 24 - 0.000001 AS in_time,
         voided_at IS NOT NULL AND voided_at < date(bill_day, '+1 day') || ' 02:00:00' AS gone_before
  FROM bills
  WHERE strftime('%Y-%m', bill_day) = '2026-05'
),
pieces AS (
  SELECT gym_code, 'tests' AS cause, paise FROM may WHERE practice AND in_time AND NOT gone_before
  UNION ALL
  SELECT gym_code, 'voided', paise FROM may WHERE NOT practice AND in_time AND NOT gone_before AND voided_at IS NOT NULL
  UNION ALL
  SELECT gym_code, 'late', paise FROM may WHERE NOT practice AND NOT in_time AND voided_at IS NULL
  UNION ALL
  SELECT gym_code, 'rebuilt', paise FROM may WHERE NOT practice AND voided_at IS NULL
),
wide AS (
  SELECT g.gym_code,
         (SELECT shown_paise FROM tile t WHERE t.gym_code = g.gym_code) AS shown,
         COALESCE(SUM(paise) FILTER (WHERE cause = 'tests'), 0) AS tests,
         COALESCE(SUM(paise) FILTER (WHERE cause = 'voided'), 0) AS voided,
         COALESCE(SUM(paise) FILTER (WHERE cause = 'late'), 0) AS late,
         COALESCE(SUM(paise) FILTER (WHERE cause = 'rebuilt'), 0) AS rebuilt
  FROM gyms g
  LEFT JOIN pieces p ON p.gym_code = g.gym_code
  GROUP BY g.gym_code
)
SELECT gym_code, shown, tests, voided, late, rebuilt,
       shown - tests - voided + late - rebuilt AS unexplained
FROM wide
ORDER BY gym_code;
