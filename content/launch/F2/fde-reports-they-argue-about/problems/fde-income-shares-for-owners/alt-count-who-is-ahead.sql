WITH sums AS (
  SELECT gym, line, COALESCE(SUM(paise), 0) AS paise
  FROM bills
  GROUP BY gym, line
),
totals AS (
  SELECT gym, SUM(paise) AS total FROM sums GROUP BY gym
),
cut AS (
  SELECT s.gym, s.line, s.paise,
         COALESCE(100 * s.paise / t.total, 0) AS floor_pct,
         COALESCE(100 * s.paise % t.total, 0) AS rest,
         CASE WHEN t.total > 0 THEN 100 ELSE 0 END AS goal
  FROM sums s
  JOIN totals t ON t.gym = s.gym
)
SELECT c.gym, c.line, c.paise,
       c.floor_pct + CASE
         WHEN (SELECT COUNT(*) FROM cut o
               WHERE o.gym = c.gym
                 AND (o.rest, o.paise) > (c.rest, c.paise))
            + (SELECT COUNT(*) FROM cut o
               WHERE o.gym = c.gym AND o.rest = c.rest AND o.paise = c.paise AND o.line < c.line)
            < c.goal - (SELECT SUM(o.floor_pct) FROM cut o WHERE o.gym = c.gym)
         THEN 1 ELSE 0 END AS pct
FROM cut c
ORDER BY c.gym, c.paise DESC, c.line;
