WITH good AS (
  SELECT buscd, km_run - (km_in - km_out + 100000) % 100000 AS off
  FROM DTY_SHT
  WHERE km_out IS NOT NULL AND km_in IS NOT NULL AND km_run IS NOT NULL
),
per_bus AS (
  SELECT buscd, COUNT(*) AS checked, SUM(off <> 0) AS differ,
         MAX(MAX(off), -MIN(off)) AS biggest_gap
  FROM good
  GROUP BY buscd
),
buses AS (
  SELECT buscd, COUNT(*) AS sheets FROM DTY_SHT GROUP BY buscd
)
SELECT b.buscd, COALESCE(p.checked, 0) AS checked, COALESCE(p.differ, 0) AS differ,
       b.sheets - COALESCE(p.checked, 0) AS not_checked, p.biggest_gap
FROM buses b
LEFT JOIN per_bus p ON p.buscd = b.buscd
ORDER BY differ DESC, b.buscd;
