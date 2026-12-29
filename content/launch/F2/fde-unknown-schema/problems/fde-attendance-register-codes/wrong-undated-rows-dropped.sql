SELECT sts, COUNT(*) AS uses,
       MIN(SUBSTR(adt, 7, 4) || '-' || SUBSTR(adt, 4, 2) || '-' || SUBSTR(adt, 1, 2)) AS first_seen,
       MAX(SUBSTR(adt, 7, 4) || '-' || SUBSTR(adt, 4, 2) || '-' || SUBSTR(adt, 1, 2)) AS last_seen
FROM ATT_REG
WHERE adt IS NOT NULL
GROUP BY sts
ORDER BY uses DESC, sts;
