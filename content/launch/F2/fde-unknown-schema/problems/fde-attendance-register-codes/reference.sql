WITH reg AS (
  SELECT sts,
         SUBSTR(adt, 7, 4) || '-' || SUBSTR(adt, 4, 2) || '-' || SUBSTR(adt, 1, 2) AS day
  FROM ATT_REG
)
SELECT sts, COUNT(*) AS uses, MIN(day) AS first_seen, MAX(day) AS last_seen
FROM reg
GROUP BY sts
ORDER BY uses DESC, sts;
