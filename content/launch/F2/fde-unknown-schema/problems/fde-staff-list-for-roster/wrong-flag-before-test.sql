SELECT sec,
       COUNT(CASE WHEN kind = 'live' THEN 1 END) AS live,
       COUNT(CASE WHEN kind = 'deleted' THEN 1 END) AS deleted,
       COUNT(CASE WHEN kind = 'test' THEN 1 END) AS test
FROM (
  SELECT sec,
         CASE WHEN del_flg IN ('Y', 'y', '1') THEN 'deleted'
              WHEN (UPPER(nm) = 'TEST' OR UPPER(nm) LIKE 'TEST %') THEN 'test'
              ELSE 'live' END AS kind
  FROM STF_MST
) kinds
GROUP BY sec
ORDER BY sec;
