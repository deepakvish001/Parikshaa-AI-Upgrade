WITH per_day AS (
  SELECT l.br_cd, l.rtn_on AS day_on,
         SUM(CASE WHEN l.days_late > 0 THEN 1 ELSE 0 END) AS late_today
  FROM RTN_LOG l
  JOIN RPT_PRD p ON l.rtn_on BETWEEN p.from_on AND p.to_on
  GROUP BY l.br_cd, l.rtn_on
)
SELECT br_cd, day_on, late_today,
       SUM(late_today) OVER w AS late_7,
       MAX(late_today) OVER w AS peak_7
FROM per_day
WINDOW w AS (PARTITION BY br_cd ORDER BY julianday(day_on)
             RANGE BETWEEN 6 PRECEDING AND CURRENT ROW)
ORDER BY br_cd, day_on;
