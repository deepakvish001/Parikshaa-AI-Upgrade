SELECT booth_cd, COUNT(*) AS paying, SUM(pass_cd IS NULL) AS no_tag, SUM(toll_ps) AS toll_ps
FROM tb_cross
WHERE void_fl IS NOT 'Y'
  AND pass_cd IS NOT 'MILK'
  AND pass_cd IS NOT 'STAFF'
GROUP BY booth_cd
ORDER BY booth_cd;
