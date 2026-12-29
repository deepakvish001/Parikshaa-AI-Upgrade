WITH per_day AS (
  SELECT br_cd, rtn_on AS day_on,
         SUM(CASE WHEN days_late > 0 THEN 1 ELSE 0 END) AS late_today
  FROM RTN_LOG
  GROUP BY br_cd, rtn_on
)
SELECT a.br_cd, a.day_on, a.late_today,
       SUM(b.late_today) AS late_7,
       MAX(b.late_today) AS peak_7
FROM RPT_PRD p
JOIN per_day a ON a.day_on BETWEEN p.from_on AND p.to_on
JOIN per_day b ON b.br_cd = a.br_cd
              AND b.day_on BETWEEN date(a.day_on, '-6 days') AND a.day_on
GROUP BY a.br_cd, a.day_on, a.late_today
ORDER BY a.br_cd, a.day_on;
