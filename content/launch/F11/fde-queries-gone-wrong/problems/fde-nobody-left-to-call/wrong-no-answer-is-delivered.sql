SELECT l.ln_no, l.mem_no,
       CAST(julianday(d.run_on) - julianday(l.due_on) AS INTEGER) AS days_late,
       COUNT(r.rmd_no) AS reminders,
       MAX(r.sent_on) AS last_reminder
FROM LOAN_TB l
CROSS JOIN RUN_DAY d
LEFT JOIN RMD_LOG r ON r.ln_no = l.ln_no
                   AND COALESCE(r.res_cd, 'D') <> 'F'
                   AND r.sent_on > l.due_on
WHERE l.ret_on IS NULL
  AND l.due_on < d.run_on
GROUP BY l.ln_no, l.mem_no, l.due_on, d.run_on
ORDER BY days_late DESC, l.ln_no;
