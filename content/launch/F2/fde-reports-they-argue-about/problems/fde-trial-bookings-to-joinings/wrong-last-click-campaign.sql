WITH firsts AS (
  SELECT lead_id, campaign, logged_at AS clicked_at, event_id AS click_id
  FROM (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY lead_id ORDER BY logged_at DESC, event_id DESC) AS rn
    FROM lead_log
    WHERE step = 'CLICK'
  )
  WHERE rn = 1
),
after AS (
  SELECT l.lead_id, l.step, l.logged_at,
         ROW_NUMBER() OVER (PARTITION BY l.lead_id ORDER BY l.logged_at, l.event_id) AS pos
  FROM lead_log l
  JOIN firsts f ON f.lead_id = l.lead_id
  WHERE (l.logged_at, l.event_id) > (f.clicked_at, f.click_id)
),
marked AS (
  SELECT *,
         COALESCE(MAX(CASE WHEN step = 'BOOK' THEN pos END) OVER w, 0) AS last_book,
         COALESCE(MAX(CASE WHEN step = 'CANCEL' THEN pos END) OVER w, 0) AS last_cancel
  FROM after
  WINDOW w AS (PARTITION BY lead_id ORDER BY pos)
),
came AS (
  SELECT lead_id, MIN(pos) AS came_pos
  FROM marked
  WHERE step = 'CAME' AND last_book > last_cancel
  GROUP BY lead_id
),
people AS (
  SELECT f.lead_id, f.campaign,
         EXISTS (SELECT 1 FROM after a WHERE a.lead_id = f.lead_id AND a.step = 'BOOK') AS booked,
         c.lead_id IS NOT NULL AS came,
         EXISTS (SELECT 1 FROM after j
                 WHERE j.lead_id = f.lead_id AND j.step = 'JOIN' AND j.pos > c.came_pos
                   AND j.logged_at <= strftime('%Y-%m-%d %H:%M', f.clicked_at, '+30 days')) AS joined
  FROM firsts f
  LEFT JOIN came c ON c.lead_id = f.lead_id
)
SELECT k.code,
       COUNT(p.lead_id) AS leads,
       COALESCE(SUM(p.booked), 0) AS booked,
       COALESCE(SUM(p.came), 0) AS came,
       COALESCE(SUM(p.joined), 0) AS joined
FROM campaigns k
LEFT JOIN people p ON p.campaign = k.code
GROUP BY k.code
ORDER BY k.code;
