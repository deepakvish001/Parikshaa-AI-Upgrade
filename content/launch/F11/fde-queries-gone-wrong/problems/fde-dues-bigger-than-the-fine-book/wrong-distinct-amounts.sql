WITH per_fine AS (
  SELECT c.fn_no, c.br_cd, c.chg_ps,
         COALESCE(SUM(DISTINCT p.pay_ps), 0) AS paid,
         COALESCE(SUM(DISTINCT w.wvr_ps), 0) AS waived
  FROM FN_CHG c
  LEFT JOIN FN_PAY p ON p.fn_no = c.fn_no AND p.st_cd = 'OK'
  LEFT JOIN FN_WVR w ON w.fn_no = c.fn_no
  GROUP BY c.fn_no, c.br_cd, c.chg_ps
)
SELECT br_cd, SUM(chg_ps) AS charged, SUM(paid) AS paid, SUM(waived) AS waived,
       SUM(MAX(chg_ps - paid - waived, 0)) AS due
FROM per_fine
GROUP BY br_cd
ORDER BY due DESC, br_cd;
