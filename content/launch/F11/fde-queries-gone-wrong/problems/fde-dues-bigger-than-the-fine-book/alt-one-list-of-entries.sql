WITH entry AS (
  SELECT fn_no, br_cd, chg_ps, 0 AS pay_ps, 0 AS wvr_ps FROM FN_CHG
  UNION ALL
  SELECT fn_no, NULL, 0, pay_ps, 0 FROM FN_PAY WHERE st_cd = 'OK'
  UNION ALL
  SELECT fn_no, NULL, 0, 0, wvr_ps FROM FN_WVR
),
per_fine AS (
  SELECT fn_no, MAX(br_cd) AS br_cd, SUM(chg_ps) AS charged,
         SUM(pay_ps) AS paid, SUM(wvr_ps) AS waived
  FROM entry
  GROUP BY fn_no
)
SELECT br_cd, SUM(charged) AS charged, SUM(paid) AS paid, SUM(waived) AS waived,
       SUM(CASE WHEN charged > paid + waived THEN charged - paid - waived ELSE 0 END) AS due
FROM per_fine
WHERE br_cd IS NOT NULL
GROUP BY br_cd
ORDER BY due DESC, br_cd;
