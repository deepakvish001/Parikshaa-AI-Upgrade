WITH RECURSIVE nums(n) AS (
  SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 6
),
sold AS (
  SELECT gym_code, CAST(substr(paid_on, 6, 2) AS INTEGER) AS n, SUM(amount_paise) AS income
  FROM pt_receipts
  WHERE status = 'P'
  GROUP BY gym_code, n
),
lines AS (
  SELECT g.gym_code, nums.n,
         COALESCE(now.income, 0) AS income,
         CASE WHEN nums.n > 1 AND printf('2026-%02d', nums.n - 1) >= substr(g.opens_on, 1, 7)
              THEN COALESCE(before.income, 0) END AS previous
  FROM gyms g
  CROSS JOIN nums
  LEFT JOIN sold now ON now.gym_code = g.gym_code AND now.n = nums.n
  LEFT JOIN sold before ON before.gym_code = g.gym_code AND before.n = nums.n - 1
  WHERE printf('2026-%02d', nums.n) >= substr(g.opens_on, 1, 7)
)
SELECT gym_code, printf('2026-%02d', n) AS month, income AS income_paise, previous AS previous_paise,
       CASE WHEN previous > 0 THEN 100 * (income - previous) / previous END AS change_pct
FROM lines
ORDER BY gym_code, n;
