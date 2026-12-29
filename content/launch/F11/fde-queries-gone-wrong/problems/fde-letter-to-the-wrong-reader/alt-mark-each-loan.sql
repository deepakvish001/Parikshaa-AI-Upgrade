WITH marked AS (
  SELECT l.mem_no, l.due_on,
         CASE WHEN l.ret_on IS NULL
               AND julianday(r.run_on) - julianday(l.due_on) > 30
              THEN 1 ELSE 0 END AS old_fl
  FROM LOAN_BK l
  CROSS JOIN RUN_DAY r
)
SELECT mem_no, SUM(old_fl) AS old_books,
       MIN(CASE WHEN old_fl = 1 THEN due_on END) AS oldest_due
FROM marked
GROUP BY mem_no
HAVING SUM(old_fl) >= 3
ORDER BY old_books DESC, mem_no;
