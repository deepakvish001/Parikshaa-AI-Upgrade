SELECT sec,
       COUNT(CASE WHEN nm NOT LIKE 'TEST%' AND COALESCE(del_flg, 'N') NOT IN ('Y', 'y', '1') THEN 1 END) AS live,
       COUNT(CASE WHEN nm NOT LIKE 'TEST%' AND del_flg IN ('Y', 'y', '1') THEN 1 END) AS deleted,
       COUNT(CASE WHEN nm LIKE 'TEST%' THEN 1 END) AS test
FROM STF_MST
GROUP BY sec
ORDER BY sec;
