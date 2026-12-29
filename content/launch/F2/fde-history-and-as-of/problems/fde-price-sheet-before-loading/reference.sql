WITH good AS (
  SELECT row_id, plan_code, from_day, rupees,
         CASE WHEN to_day IS NULL THEN '9999-12-31' ELSE date(to_day, '+1 day') END AS next_day
  FROM price_rows
  WHERE to_day IS NULL OR to_day >= from_day
),
cuts AS (
  SELECT plan_code, from_day AS cut FROM good
  UNION
  SELECT plan_code, next_day FROM good
),
pieces AS (
  SELECT plan_code, cut AS a,
         LEAD(cut) OVER (PARTITION BY plan_code ORDER BY cut) AS b
  FROM cuts
),
judged AS (
  SELECT s.plan_code, s.a, s.b,
         CASE WHEN COUNT(g.row_id) = 0 THEN 'no price'
              WHEN MIN(g.rupees) < MAX(g.rupees) THEN 'two prices'
              ELSE 'fine' END AS problem
  FROM pieces s
  LEFT JOIN good g ON g.plan_code = s.plan_code AND g.from_day <= s.a AND g.next_day > s.a
  WHERE s.b IS NOT NULL
  GROUP BY s.plan_code, s.a, s.b
),
numbered AS (
  SELECT plan_code, a, b, problem,
         ROW_NUMBER() OVER (PARTITION BY plan_code ORDER BY a)
         - ROW_NUMBER() OVER (PARTITION BY plan_code, problem ORDER BY a) AS grp
  FROM judged
)
SELECT plan_code, problem, MIN(a) AS first_day,
       CASE WHEN MAX(b) = '9999-12-31' THEN NULL ELSE date(MAX(b), '-1 day') END AS last_day
FROM numbered
WHERE problem <> 'fine'
GROUP BY plan_code, problem, grp
UNION ALL
SELECT plan_code, 'backwards', from_day, to_day
FROM price_rows
WHERE to_day < from_day
ORDER BY plan_code, first_day, problem, last_day;
