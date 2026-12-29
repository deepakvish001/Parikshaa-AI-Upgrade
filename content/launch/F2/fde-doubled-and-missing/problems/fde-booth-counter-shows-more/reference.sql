SELECT booth_cd,
       COUNT(*) AS paying,
       COUNT(*) - COUNT(pass_cd) AS no_tag,
       SUM(toll_ps) AS toll_ps
FROM tb_cross
WHERE COALESCE(void_fl, 'N') <> 'Y'
  AND (pass_cd IS NULL OR pass_cd NOT IN ('MILK', 'STAFF'))
GROUP BY booth_cd
ORDER BY booth_cd;
