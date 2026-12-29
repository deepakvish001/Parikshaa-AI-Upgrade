WITH books AS (
  SELECT b.bill_id, 'then' AS book, e.entry_id, e.valid_from, e.rupees, e.entered_at
  FROM bills b
  JOIN price_entries e ON e.plan_code = b.plan_code AND e.valid_from <= b.bill_day
  WHERE e.entered_at <= b.made_at AND e.rupees IS NOT NULL
  UNION ALL
  SELECT b.bill_id, 'now', e.entry_id, e.valid_from, e.rupees, e.entered_at
  FROM bills b
  JOIN price_entries e ON e.plan_code = b.plan_code AND e.valid_from <= b.bill_day WHERE e.rupees IS NOT NULL
),
last_word AS (
  SELECT bill_id, book, entry_id, valid_from, rupees, entered_at,
         ROW_NUMBER() OVER (PARTITION BY bill_id, book, valid_from ORDER BY entered_at DESC, entry_id DESC) AS rn
  FROM books
),
in_force AS (
  SELECT bill_id, book, rupees,
         ROW_NUMBER() OVER (PARTITION BY bill_id, book ORDER BY valid_from DESC) AS pos
  FROM last_word
  WHERE rn = 1 
)
SELECT b.bill_id, t.rupees AS known_then, n.rupees AS known_now,
       CASE WHEN b.billed_rupees IS NOT t.rupees THEN 'billed wrong'
            WHEN n.rupees IS NOT t.rupees THEN 'corrected later'
            ELSE 'fine' END AS verdict
FROM bills b
LEFT JOIN in_force t ON t.bill_id = b.bill_id AND t.book = 'then' AND t.pos = 1
LEFT JOIN in_force n ON n.bill_id = b.bill_id AND n.book = 'now' AND n.pos = 1
ORDER BY b.bill_id;
