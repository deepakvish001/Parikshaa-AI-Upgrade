SELECT r.utr AS ref, 'amount differs' AS problem, r.amt_paise AS billing_paise, b.cr_paise AS bank_paise
FROM upi_rcpt AS r JOIN bank_upi AS b ON b.txn_ref = r.utr
WHERE r.amt_paise <> b.cr_paise
UNION ALL
SELECT utr, 'only in billing', amt_paise, NULL FROM upi_rcpt WHERE utr NOT IN (SELECT txn_ref FROM bank_upi)
UNION ALL
SELECT txn_ref, 'only in bank', NULL, cr_paise FROM bank_upi WHERE txn_ref NOT IN (SELECT utr FROM upi_rcpt)
ORDER BY ref;
