SELECT sts, COUNT(*) AS uses,
       SUBSTR(MIN(adt), 7, 4) || '-' || SUBSTR(MIN(adt), 4, 2) || '-' || SUBSTR(MIN(adt), 1, 2) AS first_seen,
       SUBSTR(MAX(adt), 7, 4) || '-' || SUBSTR(MAX(adt), 4, 2) || '-' || SUBSTR(MAX(adt), 1, 2) AS last_seen
FROM ATT_REG
GROUP BY sts
ORDER BY uses DESC, sts;
