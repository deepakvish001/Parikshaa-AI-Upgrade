WITH per_day AS (
  SELECT br_cd, rtn_on AS day_on,
         SUM(CASE WHEN days_late > 0 THEN 1 ELSE 0 END) AS late_today
  FROM RTN_LOG
  GROUP BY br_cd, rtn_on
),
rolled AS (
  SELECT br_cd, day_on, late_today,
         SUM(late_today) OVER w AS late_7,
         MAX(late_today) OVER w AS peak_7
  FROM per_day
  WINDOW w AS (PARTITION BY br_cd ORDER BY julianday(day_on)
               RANGE BETWEEN 6 PRECEDING AND CURRENT ROW)
)
SELECT r.br_cd, r.day_on, r.late_today, r.late_7, r.peak_7
FROM rolled r
JOIN RPT_PRD p ON r.day_on BETWEEN p.from_on AND p.to_on
ORDER BY r.br_cd, r.day_on;
