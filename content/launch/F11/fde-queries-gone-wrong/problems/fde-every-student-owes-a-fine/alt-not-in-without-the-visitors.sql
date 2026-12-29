SELECT mem_no, mem_nm,
       CASE WHEN mem_no NOT IN (SELECT mem_no FROM FINE_DUE
                                WHERE paid_on IS NULL AND mem_no IS NOT NULL)
            THEN 'clear' ELSE 'dues' END AS no_dues
FROM MEM_MST
ORDER BY mem_no;
