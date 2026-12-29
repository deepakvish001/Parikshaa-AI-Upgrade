SELECT c.complaint_id, l.changed_by, l.changed_at, l.new_value
FROM complaints c
LEFT JOIN settings_log l
  ON l.log_id = (
    SELECT x.log_id
    FROM settings_log x
    WHERE x.account_no = c.account_no
      AND x.setting = c.setting
      AND x.old_value IS NOT x.new_value
      AND x.changed_at <= c.received_at
    ORDER BY x.changed_at DESC, x.log_id DESC
    LIMIT 1
  )
ORDER BY c.complaint_id;
