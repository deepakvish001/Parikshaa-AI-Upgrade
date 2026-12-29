SELECT l.mem_no, COUNT(*) AS old_books, MIN(l.due_on) AS oldest_due
FROM LOAN_BK l
CROSS JOIN RUN_DAY r
WHERE l.ret_on IS NULL
GROUP BY l.mem_no
HAVING COUNT(*) >= 3
   AND MAX(l.due_on) < date(MAX(r.run_on), '-30 days')
ORDER BY old_books DESC, l.mem_no;
