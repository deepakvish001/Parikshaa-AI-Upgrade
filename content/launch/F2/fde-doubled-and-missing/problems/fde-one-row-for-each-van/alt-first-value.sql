WITH clean AS (
  SELECT row_id,
         UPPER(REPLACE(REPLACE(REPLACE(COALESCE(reg_tx, ''), ' ', ''), '-', ''), '.', '')) AS key_tx,
         COALESCE(chk_fl, 'N') = 'Y' AS checked,
         COALESCE(valid_to, '0000-00-00') AS pass_to,
         upd_on
  FROM van_reg
),
beside AS (
  SELECT *,
         FIRST_VALUE(row_id) OVER w AS keep_id,
         FIRST_VALUE(checked) OVER w AS k_checked,
         FIRST_VALUE(pass_to) OVER w AS k_pass_to,
         FIRST_VALUE(upd_on) OVER w AS k_upd_on,
         COUNT(*) OVER (PARTITION BY key_tx) AS n_rows
  FROM clean
  WINDOW w AS (PARTITION BY key_tx ORDER BY checked DESC, pass_to DESC, upd_on DESC, row_id)
)
SELECT row_id, key_tx AS van_key,
       CASE WHEN row_id = keep_id THEN 'KEEP' ELSE 'DROP' END AS verdict,
       keep_id,
       CASE
         WHEN n_rows = 1 THEN 'ONLY ONE'
         WHEN row_id = keep_id THEN 'BEST OF GROUP'
         WHEN checked <> k_checked THEN 'NOT CHECKED'
         WHEN pass_to <> k_pass_to THEN 'SHORTER PASS'
         WHEN upd_on <> k_upd_on THEN 'OLDER ENTRY'
         ELSE 'SAME, LATER ROW'
       END AS reason
FROM beside
WHERE key_tx <> ''
UNION ALL
SELECT row_id, NULL, 'ASK', NULL, 'NO NUMBER' FROM beside WHERE key_tx = ''
ORDER BY row_id;
