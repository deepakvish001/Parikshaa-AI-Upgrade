SELECT f.br_cd, COUNT(*) AS receipts, SUM(f.paise) AS fine_paise
FROM FINE_RCPT f
JOIN RPT_PRD p ON substr(f.paid_at, 1, 10) BETWEEN p.from_dt AND p.to_dt
WHERE f.canc_fl = 'N'
GROUP BY f.br_cd
ORDER BY f.br_cd;
