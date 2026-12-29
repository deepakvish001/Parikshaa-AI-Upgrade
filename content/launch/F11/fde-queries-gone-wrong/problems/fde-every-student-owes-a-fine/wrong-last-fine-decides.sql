SELECT m.mem_no, m.mem_nm,
       CASE WHEN EXISTS (SELECT 1 FROM FINE_DUE f
                         WHERE f.mem_no = m.mem_no AND f.paid_on IS NULL
                           AND f.fn_no = (SELECT MAX(x.fn_no) FROM FINE_DUE x WHERE x.mem_no = m.mem_no))
            THEN 'dues' ELSE 'clear' END AS no_dues
FROM MEM_MST m
ORDER BY m.mem_no;
