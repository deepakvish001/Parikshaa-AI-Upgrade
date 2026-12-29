SELECT dairy_cd, COUNT(*) AS tries, COUNT(DISTINCT van_no) AS orders,
       COUNT(DISTINCT CASE WHEN st_cd = 'PAID' THEN van_no END) AS paid_orders
FROM pass_try
GROUP BY dairy_cd
ORDER BY dairy_cd;
