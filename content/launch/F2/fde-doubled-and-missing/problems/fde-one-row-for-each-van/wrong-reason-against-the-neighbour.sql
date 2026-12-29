WITH clean AS (
  SELECT row_id, NULLIF(UPPER(REPLACE(REPLACE(REPLACE(reg_tx, ' ', ''), '-', ''), '.', '')), '') AS van_key,
         COALESCE(chk_fl, 'N') = 'Y' AS checked, COALESCE(valid_to, '') AS valid_to, upd_on
  FROM van_reg
),
r AS (
  SELECT *, FIRST_VALUE(row_id) OVER w AS keep_id,
         LAG(checked) OVER w AS p_checked, LAG(valid_to) OVER w AS p_valid, LAG(upd_on) OVER w AS p_upd,
         COUNT(*) OVER (PARTITION BY van_key) AS n_rows
  FROM clean
  WINDOW w AS (PARTITION BY van_key ORDER BY checked DESC, valid_to DESC, upd_on DESC, row_id)
)
SELECT row_id, van_key,
       CASE WHEN van_key IS NULL THEN 'ASK' WHEN row_id = keep_id THEN 'KEEP' ELSE 'DROP' END AS verdict,
       CASE WHEN van_key IS NOT NULL THEN keep_id END AS keep_id,
       CASE WHEN van_key IS NULL THEN 'NO NUMBER' WHEN n_rows = 1 THEN 'ONLY ONE'
            WHEN row_id = keep_id THEN 'BEST OF GROUP' WHEN checked < p_checked THEN 'NOT CHECKED'
            WHEN valid_to < p_valid THEN 'SHORTER PASS' WHEN upd_on < p_upd THEN 'OLDER ENTRY'
            ELSE 'SAME, LATER ROW' END AS reason
FROM r
ORDER BY row_id;
