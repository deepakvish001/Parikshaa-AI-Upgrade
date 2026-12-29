WITH pairs AS (
  SELECT l.ln_no, l.mem_no,
         CAST(julianday(d.run_on) - julianday(l.due_on) AS INTEGER) AS days_late,
         CASE WHEN r.res_cd = 'D' AND r.sent_on > l.due_on THEN r.sent_on END AS good_on
  FROM LOAN_TB l
  CROSS JOIN RUN_DAY d
  LEFT JOIN RMD_LOG r ON r.ln_no = l.ln_no
  WHERE l.ret_on IS NULL
    AND l.due_on < d.run_on
)
SELECT ln_no, mem_no, days_late, COUNT(good_on) AS reminders, MAX(good_on) AS last_reminder
FROM pairs
GROUP BY ln_no, mem_no, days_late
ORDER BY days_late DESC, ln_no;
