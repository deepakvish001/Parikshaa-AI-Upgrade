WITH queue AS (
  SELECT n.utr, i.inv_no, i.inv_dt, i.bill_paise,
         COALESCE(b.paise, 0) AS paise,
         SUM(i.bill_paise) OVER (
           PARTITION BY n.utr ORDER BY i.inv_dt, i.inv_no
         ) - i.bill_paise AS older_paise
  FROM pay_note AS n
  JOIN inv AS i ON i.inv_no = n.inv_no
  LEFT JOIN bank_in AS b ON b.utr = n.utr
),
paid AS (
  SELECT utr, inv_no, inv_dt, bill_paise,
         MAX(0, MIN(bill_paise, paise - older_paise)) AS got_paise
  FROM queue
)
SELECT utr, inv_no, inv_dt, bill_paise, got_paise, bill_paise - got_paise AS still_due
FROM paid
ORDER BY utr, inv_dt, inv_no;
