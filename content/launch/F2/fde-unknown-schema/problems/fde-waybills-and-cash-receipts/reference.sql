WITH per_waybill AS (
  SELECT w.wbno, COUNT(r.rcno) AS receipts
  FROM WAYBL w
  LEFT JOIN CASH_RCT r ON r.wbno = w.wbno
  GROUP BY w.wbno
)
SELECT receipts, COUNT(*) AS waybills
FROM per_waybill
GROUP BY receipts
ORDER BY receipts;
