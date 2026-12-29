SELECT b.booking_id, b.plan_code, b.booked_on, p.monthly_rupees AS price_then
FROM bookings b
LEFT JOIN price_list p
  ON p.plan_code = b.plan_code
 AND p.valid_from <= b.booked_on
 AND (p.valid_to IS NULL OR p.valid_to = '' OR p.valid_to >= b.booked_on)
ORDER BY b.booking_id;
