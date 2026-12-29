SELECT COALESCE(c.n, 0) AS receipts, COUNT(*) AS waybills
FROM WAYBL w
LEFT JOIN (SELECT wbno, COUNT(*) AS n FROM CASH_RCT GROUP BY wbno) c ON c.wbno = w.wbno
GROUP BY COALESCE(c.n, 0)
ORDER BY receipts;
