WITH clean AS (
  SELECT gym, lower(trim(COALESCE(source, ''))) AS src, fee_paise
  FROM joinings
),
sums AS (
  SELECT gym, src, COUNT(*) AS n, SUM(fee_paise) AS fee
  FROM clean
  GROUP BY gym, src
),
placed AS (
  SELECT gym, src, n, fee,
         CASE WHEN src IN ('', 'others') THEN 4
              ELSE MIN(4, ROW_NUMBER() OVER (
                PARTITION BY gym, src IN ('', 'others')
                ORDER BY n DESC, fee DESC, src)) END AS place
  FROM sums
)
SELECT gym, place,
       CASE WHEN place = 4 THEN 'all others' ELSE MAX(src) END AS source,
       SUM(n) AS joinings,
       SUM(fee) AS fee_paise
FROM placed
GROUP BY gym, place
ORDER BY gym, place;
