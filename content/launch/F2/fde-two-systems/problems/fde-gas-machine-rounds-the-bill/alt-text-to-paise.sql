WITH slip AS (
  SELECT memo_no, CAST(REPLACE(printf('%.2f', paid_rs), '.', '') AS INTEGER) AS card_paise
  FROM card_slip
  WHERE paid_rs IS NOT NULL
)
SELECT m.memo_no,
       m.net_paise AS bill_paise,
       s.card_paise,
       s.card_paise - m.net_paise AS diff_paise,
       CASE WHEN s.card_paise = m.net_paise THEN 'same'
            WHEN s.card_paise BETWEEN m.net_paise - 50 AND m.net_paise + 50 THEN 'rounding'
            ELSE 'real' END AS verdict
FROM cash_memo AS m
JOIN slip AS s ON s.memo_no = m.memo_no
ORDER BY m.memo_no;
