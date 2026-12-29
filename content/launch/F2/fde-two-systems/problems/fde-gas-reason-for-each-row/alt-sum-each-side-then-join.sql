WITH bill AS MATERIALIZED (
  SELECT COALESCE(pay_ref, 'receipt ' || rcpt_no) AS item, COUNT(*) AS n, SUM(paise) AS total,
         MIN(paise) AS low, MAX(paise) AS high, MAX(rcpt_dt) AS newest
  FROM receipt
  GROUP BY 1
),
bank AS MATERIALIZED (
  SELECT COALESCE(pay_ref, 'bank line ' || line_no) AS item, COUNT(*) AS n, SUM(paise) AS total,
         MIN(paise) AS low, MAX(paise) AS high, SUM(kind = 'CHG') AS charges
  FROM bank_line
  GROUP BY 1
),
report AS (
  SELECT b.item, b.total AS billing_paise, COALESCE(k.total, 0) AS bank_paise,
         CASE WHEN k.item IS NULL AND JULIANDAY((SELECT last_day FROM stmt_till)) - JULIANDAY(b.newest) <= 1 THEN 'still on its way'
              WHEN k.item IS NULL THEN 'never reached the bank'
              WHEN b.n > 1 AND k.n = 1 AND b.low = k.total AND b.high = k.total THEN 'entered twice'
              WHEN b.n = 1 AND k.n > 1 AND k.low = b.total AND k.high = b.total THEN 'paid twice'
              WHEN k.total - b.total BETWEEN -100 AND 100 THEN 'rounding'
              ELSE 'amount differs' END AS reason
  FROM bill AS b LEFT JOIN bank AS k ON k.item = b.item
  UNION ALL
  SELECT k.item, 0, k.total, CASE WHEN k.charges > 0 THEN 'bank charge' ELSE 'not entered in billing' END
  FROM bank AS k
  WHERE NOT EXISTS (SELECT 1 FROM bill AS b WHERE b.item = k.item)
)
SELECT item, billing_paise, bank_paise, bank_paise - billing_paise AS gap_paise,
       CASE WHEN bank_paise = billing_paise THEN 'agrees' ELSE reason END AS reason
FROM report
ORDER BY item;
