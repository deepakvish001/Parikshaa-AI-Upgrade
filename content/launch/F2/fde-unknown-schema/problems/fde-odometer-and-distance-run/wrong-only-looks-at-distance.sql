WITH sheets AS (
  SELECT buscd, km_run,
         ABS(km_run - (km_in - km_out + CASE WHEN km_in < km_out THEN 100000 ELSE 0 END)) AS gap
  FROM DTY_SHT
)
SELECT buscd,
       COUNT(km_run) AS checked,
       COUNT(CASE WHEN gap <> 0 THEN 1 END) AS differ,
       COUNT(*) - COUNT(km_run) AS not_checked,
       MAX(gap) AS biggest_gap
FROM sheets
GROUP BY buscd
ORDER BY differ DESC, buscd;
