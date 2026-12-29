WITH pair AS (
  SELECT m.memo_no,
         m.net_paise AS bill_paise,
         CAST(ROUND(s.paid_rs * 100) AS INTEGER) AS card_paise
  FROM cash_memo AS m
  JOIN card_slip AS s ON s.memo_no = m.memo_no
  WHERE s.paid_rs IS NOT NULL
)
SELECT memo_no, bill_paise, card_paise,
       card_paise - bill_paise AS diff_paise,
       CASE WHEN card_paise = bill_paise THEN 'same'
            WHEN ABS(card_paise - bill_paise) <= 50 THEN 'rounding'
            ELSE 'real' END AS verdict
FROM pair
ORDER BY memo_no;
