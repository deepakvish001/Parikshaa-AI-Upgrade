SELECT b.booking_id, b.plan_code, b.booked_on,
       (SELECT p.monthly_rupees
        FROM price_list p
        WHERE p.plan_code = b.plan_code
          AND b.booked_on BETWEEN p.valid_from AND COALESCE(NULLIF(p.valid_to, ''), '9999-12-31')) AS price_then
FROM bookings b
ORDER BY b.booking_id;
