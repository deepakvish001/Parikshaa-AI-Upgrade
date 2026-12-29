WITH RECURSIVE months(month) AS (
  SELECT '2026-01'
  UNION ALL
  SELECT strftime('%Y-%m', month || '-01', '+1 month') FROM months WHERE month < '2026-06'
),
monthly AS (
  SELECT g.gym_code, m.month, COALESCE(SUM(r.amount_paise), 0) AS income
  FROM gyms g
  JOIN months m
    ON m.month >= substr(g.opens_on, 1, 7)
  LEFT JOIN pt_receipts r
    ON r.gym_code = g.gym_code
   AND substr(r.paid_on, 1, 7) = m.month
  WHERE r.status = 'P' OR r.status IS NULL
  GROUP BY g.gym_code, m.month
),
paired AS (
  SELECT gym_code, month, income,
         LAG(income) OVER (PARTITION BY gym_code ORDER BY month) AS previous
  FROM monthly
)
SELECT gym_code, month, income AS income_paise, previous AS previous_paise,
       CASE WHEN previous > 0 THEN 100 * (income - previous) / previous END AS change_pct
FROM paired
ORDER BY gym_code, month;
