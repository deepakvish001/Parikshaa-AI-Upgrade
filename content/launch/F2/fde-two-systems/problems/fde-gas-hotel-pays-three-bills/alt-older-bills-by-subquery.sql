WITH noted AS MATERIALIZED (
  SELECT n.utr, i.inv_no, i.inv_dt, i.bill_paise
  FROM pay_note AS n JOIN inv AS i ON i.inv_no = n.inv_no
),
left_over AS (
  SELECT x.utr, x.inv_no, x.inv_dt, x.bill_paise,
         COALESCE((SELECT b.paise FROM bank_in AS b WHERE b.utr = x.utr), 0)
         - COALESCE((SELECT SUM(o.bill_paise) FROM noted AS o
                     WHERE o.utr = x.utr
                       AND (o.inv_dt < x.inv_dt OR (o.inv_dt = x.inv_dt AND o.inv_no < x.inv_no))), 0) AS money
  FROM noted AS x
)
SELECT utr, inv_no, inv_dt, bill_paise,
       CASE WHEN money <= 0 THEN 0 WHEN money < bill_paise THEN money ELSE bill_paise END AS got_paise,
       bill_paise - CASE WHEN money <= 0 THEN 0 WHEN money < bill_paise THEN money ELSE bill_paise END AS still_due
FROM left_over
ORDER BY utr, inv_dt, inv_no;
