WITH clean AS (
  SELECT row_id,
         NULLIF(UPPER(REPLACE(REPLACE(REPLACE(reg_tx, ' ', ''), '-', ''), '.', '')), '') AS van_key,
         CASE WHEN chk_fl = 'Y' THEN 1 ELSE 0 END AS checked,
         COALESCE(valid_to, '') AS valid_to,
         upd_on
  FROM van_reg
),
ranked AS (
  SELECT *,
         ROW_NUMBER() OVER (
           PARTITION BY van_key ORDER BY checked DESC, valid_to DESC, upd_on DESC, row_id
         ) AS rn,
         COUNT(*) OVER (PARTITION BY van_key) AS n_rows
  FROM clean
  WHERE van_key IS NOT NULL
)
SELECT c.row_id,
       c.van_key,
       CASE WHEN c.van_key IS NULL THEN 'ASK' WHEN c.row_id = k.row_id THEN 'KEEP' ELSE 'DROP' END AS verdict,
       k.row_id AS keep_id,
       CASE
         WHEN c.van_key IS NULL THEN 'NO NUMBER'
         WHEN k.n_rows = 1 THEN 'ONLY ONE'
         WHEN c.row_id = k.row_id THEN 'BEST OF GROUP'
         WHEN c.checked < k.checked THEN 'NOT CHECKED'
         WHEN c.valid_to < k.valid_to THEN 'SHORTER PASS'
         WHEN c.upd_on < k.upd_on THEN 'OLDER ENTRY'
         ELSE 'SAME, LATER ROW'
       END AS reason
FROM clean c
LEFT JOIN ranked k ON k.van_key = c.van_key AND k.rn = 1
ORDER BY c.row_id;
