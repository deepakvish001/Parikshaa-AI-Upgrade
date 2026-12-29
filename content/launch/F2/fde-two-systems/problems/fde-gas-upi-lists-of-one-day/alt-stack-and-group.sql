WITH stacked AS (
  SELECT utr AS ref, 1 AS in_billing, 0 AS in_bank, amt_paise, NULL AS cr_paise FROM upi_rcpt
  UNION ALL
  SELECT txn_ref, 0, 1, NULL, cr_paise FROM bank_upi
),
one_row AS (
  SELECT ref, SUM(in_billing) AS in_billing, SUM(in_bank) AS in_bank,
         MAX(amt_paise) AS billing_paise, MAX(cr_paise) AS bank_paise
  FROM stacked
  GROUP BY ref
)
SELECT ref,
       CASE WHEN in_bank = 0 THEN 'only in billing'
            WHEN in_billing = 0 THEN 'only in bank'
            ELSE 'amount differs' END AS problem,
       billing_paise, bank_paise
FROM one_row
WHERE in_bank = 0 OR in_billing = 0 OR billing_paise IS NULL OR billing_paise <> bank_paise
ORDER BY ref;
