WITH book AS (SELECT book_dt AS day, memo_no AS memo, SUM(amt_paise) AS paise FROM day_book GROUP BY book_dt, memo_no),
bank AS (SELECT dep_dt AS day, memo_ref AS memo, SUM(amt_paise) AS paise FROM cash_slip GROUP BY dep_dt, memo_ref)
SELECT b.day, SUM(b.paise) AS total_paise, SUM(b.paise <> COALESCE(k.paise, 0)) AS bad_memos
FROM book AS b LEFT JOIN bank AS k ON k.day = b.day AND k.memo = b.memo
GROUP BY b.day
HAVING SUM(b.paise) = (SELECT SUM(x.paise) FROM bank AS x WHERE x.day = b.day)
   AND SUM(b.paise <> COALESCE(k.paise, 0)) > 0
ORDER BY b.day;
