WITH came AS (
  SELECT DISTINCT member_no FROM door_log
  WHERE answer = 'OK' AND swiped_at BETWEEN '2026-06-01' AND '2026-06-30'
)
SELECT m.home_gym,
       COUNT(CASE WHEN m.plan_ends >= '2026-06-30' THEN 1 END) AS paid,
       COUNT(c.member_no) AS came,
       COUNT(CASE WHEN m.last_app_open >= '2026-06-01' THEN 1 END) AS used_app,
       COUNT(CASE WHEN m.kind = 'M' AND m.plan_ends >= '2026-06-30' AND c.member_no IS NOT NULL THEN 1 END) AS agreed
FROM members m
LEFT JOIN came c ON c.member_no = m.member_no
GROUP BY m.home_gym
ORDER BY m.home_gym;
