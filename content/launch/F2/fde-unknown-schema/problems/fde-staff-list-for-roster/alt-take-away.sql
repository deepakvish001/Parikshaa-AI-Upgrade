SELECT sec,
       COUNT(*) - SUM(is_test) - SUM(is_del * (1 - is_test)) AS live,
       SUM(is_del * (1 - is_test)) AS deleted,
       SUM(is_test) AS test
FROM (
  SELECT sec,
         (LOWER(nm) || ' ') LIKE 'test %' AS is_test,
         COALESCE(del_flg, 'N') IN ('Y', 'y', '1') AS is_del
  FROM STF_MST
) marked
GROUP BY sec
ORDER BY sec;
