SELECT f.br_cd, COUNT(*) AS receipts, SUM(f.paise) AS fine_paise
FROM FINE_RCPT f
JOIN RPT_PRD p ON f.paid_at >= p.from_dt
              AND f.paid_at < date(p.to_dt, '+1 day')
WHERE f.canc_fl = 'N'
GROUP BY f.br_cd
ORDER BY f.br_cd;
