WITH both AS (
  SELECT b.bill_id, b.billed_rupees,
       (SELECT e.rupees
        FROM price_entries e
        WHERE e.plan_code = b.plan_code
          AND e.valid_from <= b.bill_day
          AND e.entered_at <= b.made_at
          AND e.rupees IS NOT NULL
          AND NOT EXISTS (
            SELECT 1
            FROM price_entries x
            WHERE x.plan_code = e.plan_code
              AND x.valid_from = e.valid_from
          AND x.entered_at <= b.made_at
              AND (x.entered_at > e.entered_at OR (x.entered_at = e.entered_at AND x.entry_id > e.entry_id))
          )
        ORDER BY e.valid_from DESC
        LIMIT 1) AS known_then,
       (SELECT e.rupees
        FROM price_entries e
        WHERE e.plan_code = b.plan_code
          AND e.valid_from <= b.bill_day
          AND e.rupees IS NOT NULL
          AND NOT EXISTS (
            SELECT 1
            FROM price_entries x
            WHERE x.plan_code = e.plan_code
              AND x.valid_from = e.valid_from
              AND (x.entered_at > e.entered_at OR (x.entered_at = e.entered_at AND x.entry_id > e.entry_id))
          )
        ORDER BY e.valid_from DESC
        LIMIT 1) AS known_now
  FROM bills b
)
SELECT bill_id, known_then, known_now,
       CASE WHEN known_then IS NULL OR billed_rupees <> known_then THEN 'billed wrong'
            WHEN known_now IS NULL OR known_now <> known_then THEN 'corrected later'
            ELSE 'fine' END AS verdict
FROM both
ORDER BY bill_id;
