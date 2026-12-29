SELECT m.mem_no, m.mem_nm,
       CASE WHEN COUNT(f.fn_no) = 0 THEN 'clear' ELSE 'dues' END AS no_dues
FROM MEM_MST m
LEFT JOIN FINE_DUE f ON f.mem_no = m.mem_no AND f.paid_on IS NULL
GROUP BY m.mem_no, m.mem_nm
ORDER BY m.mem_no;
