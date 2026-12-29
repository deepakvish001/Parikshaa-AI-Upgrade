WITH good AS (
  SELECT row_id, plan_code, from_day, rupees,
         CASE WHEN to_day IS NULL THEN '9999-12-31' ELSE date(to_day, '+1 day') END AS next_day
  FROM price_rows
  WHERE to_day IS NULL OR to_day >= from_day
),
before_row AS (
  SELECT plan_code, from_day,
         MAX(next_day) OVER (PARTITION BY plan_code ORDER BY from_day, next_day ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS covered_until
  FROM good
),
clashes AS (
  SELECT a.plan_code, MAX(a.from_day, b.from_day) AS a, MIN(a.next_day, b.next_day) AS b
  FROM good a
  JOIN good b
    ON b.plan_code = a.plan_code
   AND a.row_id < b.row_id
   AND a.rupees <> b.rupees
   AND a.from_day < date(b.next_day, '-1 day') AND b.from_day < date(a.next_day, '-1 day')
),
marked AS (
  SELECT plan_code, a, b,
         MAX(b) OVER (PARTITION BY plan_code ORDER BY a, b ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS seen_until
  FROM clashes
),
grouped AS (
  SELECT plan_code, a, b,
         SUM(CASE WHEN seen_until >= a THEN 0 ELSE 1 END) OVER (PARTITION BY plan_code ORDER BY a, b ROWS UNBOUNDED PRECEDING) AS grp
  FROM marked
),
merged AS (
  SELECT plan_code, MIN(a) AS a, MAX(b) AS b FROM grouped GROUP BY plan_code, grp
)
SELECT plan_code, 'backwards' AS problem, from_day AS first_day, to_day AS last_day
FROM price_rows
WHERE to_day < from_day
UNION ALL
SELECT plan_code, 'no price', covered_until, date(from_day, '-1 day')
FROM before_row
WHERE covered_until < from_day
UNION ALL
SELECT plan_code, 'two prices', a, CASE WHEN b = '9999-12-31' THEN NULL ELSE date(b, '-1 day') END
FROM merged
ORDER BY plan_code, first_day, problem, last_day;
