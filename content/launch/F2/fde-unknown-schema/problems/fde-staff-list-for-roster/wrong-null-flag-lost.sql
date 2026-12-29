SELECT sec,
       COUNT(CASE WHEN NOT (UPPER(nm) = 'TEST' OR UPPER(nm) LIKE 'TEST %') AND del_flg NOT IN ('Y', 'y', '1') THEN 1 END) AS live,
       COUNT(CASE WHEN NOT (UPPER(nm) = 'TEST' OR UPPER(nm) LIKE 'TEST %') AND del_flg IN ('Y', 'y', '1') THEN 1 END) AS deleted,
       COUNT(CASE WHEN (UPPER(nm) = 'TEST' OR UPPER(nm) LIKE 'TEST %') THEN 1 END) AS test
FROM STF_MST
GROUP BY sec
ORDER BY sec;
