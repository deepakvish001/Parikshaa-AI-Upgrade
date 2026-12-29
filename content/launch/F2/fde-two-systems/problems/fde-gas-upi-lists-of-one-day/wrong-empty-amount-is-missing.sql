SELECT r.utr AS ref,
       CASE WHEN b.cr_paise IS NULL THEN 'only in billing' ELSE 'amount differs' END AS problem,
       r.amt_paise AS billing_paise, b.cr_paise AS bank_paise
FROM upi_rcpt AS r LEFT JOIN bank_upi AS b ON b.txn_ref = r.utr
WHERE b.cr_paise IS NULL OR r.amt_paise <> b.cr_paise
UNION ALL
SELECT b.txn_ref, 'only in bank', NULL, b.cr_paise
FROM bank_upi AS b LEFT JOIN upi_rcpt AS r ON r.utr = b.txn_ref
WHERE r.amt_paise IS NULL
ORDER BY ref;
