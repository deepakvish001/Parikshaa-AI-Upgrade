WITH pay AS (
  SELECT fn_no, SUM(pay_ps) AS paid
  FROM FN_PAY
  WHERE st_cd = 'OK'
  GROUP BY fn_no
),
wvr AS (
  SELECT fn_no, SUM(wvr_ps) AS waived
  FROM FN_WVR
  GROUP BY fn_no
)
SELECT c.br_cd,
       SUM(c.chg_ps) AS charged,
       SUM(COALESCE(p.paid, 0)) AS paid,
       SUM(COALESCE(w.waived, 0)) AS waived,
       MAX(SUM(c.chg_ps - COALESCE(p.paid, 0) - COALESCE(w.waived, 0)), 0) AS due
FROM FN_CHG c
LEFT JOIN pay p ON p.fn_no = c.fn_no
LEFT JOIN wvr w ON w.fn_no = c.fn_no
GROUP BY c.br_cd
ORDER BY due DESC, c.br_cd;
