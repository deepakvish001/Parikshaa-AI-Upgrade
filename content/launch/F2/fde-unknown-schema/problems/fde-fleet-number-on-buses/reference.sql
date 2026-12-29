SELECT flt_no, COUNT(*) AS buses
FROM BUS_MST
GROUP BY flt_no
HAVING COUNT(*) > 1 OR flt_no IS NULL;
