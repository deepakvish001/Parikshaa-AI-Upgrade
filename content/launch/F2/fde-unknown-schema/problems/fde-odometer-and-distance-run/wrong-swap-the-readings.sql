WITH sheets AS (
  SELECT buscd, km_run,
         ABS(km_run - ABS(km_in - km_out)) AS gap
  FROM DTY_SHT
)
SELECT buscd,
       COUNT(gap) AS checked,
       COUNT(CASE WHEN gap <> 0 THEN 1 END) AS differ,
       COUNT(*) - COUNT(gap) AS not_checked,
       MAX(gap) AS biggest_gap
FROM sheets
GROUP BY buscd
ORDER BY differ DESC, buscd;
