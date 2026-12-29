SELECT l.mem_no, COUNT(*) AS old_books, MIN(l.due_on) AS oldest_due
FROM LOAN_BK l
CROSS JOIN RUN_DAY r
WHERE l.ret_on IS NULL
  AND l.due_on <= date(r.run_on, '-30 days')
GROUP BY l.mem_no
HAVING COUNT(*) >= 3
ORDER BY old_books DESC, l.mem_no;
