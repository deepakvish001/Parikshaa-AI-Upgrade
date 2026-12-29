SELECT receipts, COUNT(*) AS waybills
FROM (
  SELECT (SELECT COUNT(*) FROM CASH_RCT r WHERE r.wbno = w.wbno) AS receipts
  FROM WAYBL w
) counted
GROUP BY receipts
ORDER BY receipts;
