SELECT m.mem_no, m.mem_nm,
       CASE WHEN m.mem_no IN (SELECT mem_no FROM FINE_DUE WHERE paid_on IS NOT NULL)
              OR NOT EXISTS (SELECT 1 FROM FINE_DUE f WHERE f.mem_no = m.mem_no)
            THEN 'clear' ELSE 'dues' END AS no_dues
FROM MEM_MST m
ORDER BY m.mem_no;
