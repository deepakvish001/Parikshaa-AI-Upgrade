SELECT home_gym,
       SUM(is_paid) AS paid,
       SUM(has_come) AS came,
       SUM(has_app) AS used_app,
       SUM(is_paid AND has_come AND kind = 'M') AS agreed
FROM (
  SELECT m.home_gym, m.kind,
         COALESCE(m.plan_ends, '') >= '2026-06-30' AS is_paid,
         COALESCE(m.last_app_open, '') >= '2026-06-01' AS has_app,
         EXISTS (SELECT 1 FROM door_log d
                 WHERE d.member_no = m.member_no AND d.answer = 'OK'
                   AND substr(d.swiped_at, 1, 7) = '2026-06') AS has_come
  FROM members m
)
GROUP BY home_gym
ORDER BY home_gym;
