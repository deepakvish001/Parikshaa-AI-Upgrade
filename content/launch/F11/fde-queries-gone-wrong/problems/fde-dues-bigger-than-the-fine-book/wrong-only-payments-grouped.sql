WITH pay AS (
  SELECT fn_no, SUM(pay_ps) AS paid
  FROM FN_PAY
  WHERE st_cd = 'OK'
  GROUP BY fn_no
),
per_fine AS (
  SELECT c.br_cd, c.chg_ps, COALESCE(p.paid, 0) AS paid, COALESCE(w.wvr_ps, 0) AS waived
  FROM FN_CHG c
  LEFT JOIN pay p ON p.fn_no = c.fn_no
  LEFT JOIN FN_WVR w ON w.fn_no = c.fn_no
)
SELECT br_cd, SUM(chg_ps) AS charged, SUM(paid) AS paid, SUM(waived) AS waived,
       SUM(MAX(chg_ps - paid - waived, 0)) AS due
FROM per_fine
GROUP BY br_cd
ORDER BY due DESC, br_cd;
