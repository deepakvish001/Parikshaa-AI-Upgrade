SELECT a.flt_no, COUNT(*) + 1 AS buses
FROM BUS_MST a
JOIN BUS_MST b ON b.flt_no = a.flt_no AND b.srno > a.srno
GROUP BY a.flt_no
UNION ALL
SELECT flt_no, COUNT(*) FROM BUS_MST WHERE flt_no IS NULL GROUP BY flt_no;
