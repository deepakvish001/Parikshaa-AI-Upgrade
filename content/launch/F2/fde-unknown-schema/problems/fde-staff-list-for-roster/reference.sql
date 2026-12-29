WITH kinds AS (
  SELECT sec,
         CASE WHEN UPPER(nm) = 'TEST' OR UPPER(nm) LIKE 'TEST %' THEN 'test'
              WHEN del_flg IN ('Y', 'y', '1') THEN 'deleted'
              ELSE 'live' END AS kind
  FROM STF_MST
)
SELECT sec,
       COUNT(CASE WHEN kind = 'live' THEN 1 END) AS live,
       COUNT(CASE WHEN kind = 'deleted' THEN 1 END) AS deleted,
       COUNT(CASE WHEN kind = 'test' THEN 1 END) AS test
FROM kinds
GROUP BY sec
ORDER BY sec;
