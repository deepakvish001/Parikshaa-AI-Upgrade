WITH clicks AS (
  SELECT l.lead_id, l.campaign, l.logged_at, l.event_id
  FROM lead_log l
  WHERE l.step = 'CLICK'
    AND NOT EXISTS (SELECT 1 FROM lead_log e
                    WHERE e.lead_id = l.lead_id AND e.step = 'CLICK'
                      AND (e.logged_at < l.logged_at OR (e.logged_at = l.logged_at AND e.event_id < l.event_id)))
),
ev AS (
  SELECT l.lead_id, l.step, l.logged_at,
         l.logged_at || printf('%012d', l.event_id) AS k,
         strftime('%s', l.logged_at) - strftime('%s', c.logged_at) AS secs
  FROM lead_log l
  JOIN clicks c ON c.lead_id = l.lead_id
  WHERE l.logged_at || printf('%012d', l.event_id) > c.logged_at || printf('%012d', c.event_id)
),
good AS (
  SELECT v.lead_id, MIN(v.k) AS k
  FROM ev v
  WHERE v.step = 'CAME'
    AND (SELECT b.step FROM ev b
         WHERE b.lead_id = v.lead_id AND b.step IN ('BOOK', 'CANCEL') AND b.k < v.k
         ORDER BY b.k DESC LIMIT 1) = 'BOOK'
  GROUP BY v.lead_id
)
SELECT p.code,
       COUNT(DISTINCT c.lead_id) AS leads,
       COUNT(DISTINCT b.lead_id) AS booked,
       COUNT(DISTINCT g.lead_id) AS came,
       COUNT(DISTINCT j.lead_id) AS joined
FROM campaigns p
LEFT JOIN clicks c ON c.campaign = p.code
LEFT JOIN (SELECT DISTINCT lead_id FROM ev WHERE step = 'BOOK') b ON b.lead_id = c.lead_id
LEFT JOIN good g ON g.lead_id = c.lead_id
LEFT JOIN (SELECT DISTINCT e.lead_id FROM ev e JOIN good o ON o.lead_id = e.lead_id AND e.k > o.k
           WHERE e.step = 'JOIN' AND e.secs <= 30 * 86400) j ON j.lead_id = c.lead_id
GROUP BY p.code
ORDER BY p.code;
