SELECT sts, COUNT(*) AS uses,
       SUBSTR(MIN(ymd), 1, 4) || '-' || SUBSTR(MIN(ymd), 5, 2) || '-' || SUBSTR(MIN(ymd), 7, 2) AS first_seen,
       SUBSTR(MAX(ymd), 1, 4) || '-' || SUBSTR(MAX(ymd), 5, 2) || '-' || SUBSTR(MAX(ymd), 7, 2) AS last_seen
FROM (
  SELECT sts,
         CAST(SUBSTR(adt, 7) AS INTEGER) * 10000
         + CAST(SUBSTR(adt, 4, 2) AS INTEGER) * 100
         + CAST(SUBSTR(adt, 1, 2) AS INTEGER) AS ymd
  FROM ATT_REG
) d
GROUP BY sts
ORDER BY uses DESC, sts;
