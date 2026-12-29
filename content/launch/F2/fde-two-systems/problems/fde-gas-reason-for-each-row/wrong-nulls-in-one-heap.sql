WITH side AS (
  SELECT COALESCE(pay_ref, 'receipt ' || (SELECT MIN(rcpt_no) FROM receipt WHERE pay_ref IS NULL)) AS item, 1 AS in_billing, rcpt_dt, paise, NULL AS kind
  FROM receipt
  UNION ALL
  SELECT COALESCE(pay_ref, 'bank line ' || (SELECT MIN(line_no) FROM bank_line WHERE pay_ref IS NULL)), 0, NULL, paise, kind
  FROM bank_line
),
item AS (
  SELECT item,
         SUM(in_billing) AS receipts,
         SUM(1 - in_billing) AS bank_lines,
         SUM(CASE WHEN in_billing = 1 THEN paise ELSE 0 END) AS billing_paise,
         SUM(CASE WHEN in_billing = 0 THEN paise ELSE 0 END) AS bank_paise,
         MIN(paise) AS lowest,
         MAX(paise) AS highest,
         MAX(rcpt_dt) AS newest_receipt,
         MAX(kind) AS kind
  FROM side
  GROUP BY item
)
SELECT item, billing_paise, bank_paise, bank_paise - billing_paise AS gap_paise,
       CASE
         WHEN bank_paise = billing_paise THEN 'agrees'
         WHEN receipts = 0 AND kind = 'CHG' THEN 'bank charge'
         WHEN receipts = 0 THEN 'not entered in billing'
         WHEN bank_lines = 0
              AND newest_receipt >= (SELECT DATE(last_day, '-1 day') FROM stmt_till) THEN 'still on its way'
         WHEN bank_lines = 0 THEN 'never reached the bank'
         WHEN receipts > 1 AND bank_lines = 1 AND lowest = highest THEN 'entered twice'
         WHEN receipts = 1 AND bank_lines > 1 AND lowest = highest THEN 'paid twice'
         WHEN ABS(bank_paise - billing_paise) <= 100 THEN 'rounding'
         ELSE 'amount differs'
       END AS reason
FROM item
ORDER BY item;
