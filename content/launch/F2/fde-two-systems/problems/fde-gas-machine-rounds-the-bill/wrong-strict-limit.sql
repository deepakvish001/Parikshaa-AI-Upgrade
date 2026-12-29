SELECT m.memo_no, m.net_paise AS bill_paise, CAST(ROUND(s.paid_rs * 100) AS INTEGER) AS card_paise,
       CAST(ROUND(s.paid_rs * 100) AS INTEGER) - m.net_paise AS diff_paise,
       CASE WHEN CAST(ROUND(s.paid_rs * 100) AS INTEGER) = m.net_paise THEN 'same'
            WHEN ABS(CAST(ROUND(s.paid_rs * 100) AS INTEGER) - m.net_paise) < 50 THEN 'rounding'
            ELSE 'real' END AS verdict
FROM cash_memo AS m JOIN card_slip AS s ON s.memo_no = m.memo_no
WHERE s.paid_rs IS NOT NULL
ORDER BY m.memo_no;
