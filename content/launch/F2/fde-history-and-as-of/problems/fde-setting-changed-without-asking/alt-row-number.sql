WITH ranked AS (
  SELECT c.complaint_id, l.changed_by, l.changed_at, l.new_value,
         ROW_NUMBER() OVER (PARTITION BY c.complaint_id ORDER BY l.changed_at DESC, l.log_id DESC) AS rn
  FROM complaints c
  LEFT JOIN settings_log l
    ON l.account_no = c.account_no
   AND l.setting = c.setting
   AND l.changed_at < c.received_at
   AND NOT (COALESCE(l.old_value, '(none)') = COALESCE(l.new_value, '(none)'))
)
SELECT complaint_id, changed_by, changed_at, new_value
FROM ranked
WHERE rn = 1
ORDER BY complaint_id;
