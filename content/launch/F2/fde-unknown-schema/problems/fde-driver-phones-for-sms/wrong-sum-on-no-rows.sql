SELECT COUNT(*) AS drivers,
       SUM(CASE WHEN phn IS NULL THEN 1 ELSE 0 END) AS no_value,
       SUM(CASE WHEN TRIM(phn) = '' THEN 1 ELSE 0 END) AS empty_text,
       SUM(CASE WHEN TRIM(phn) = '0000000000' THEN 1 ELSE 0 END) AS form_default,
       SUM(CASE WHEN TRIM(phn) NOT IN ('', '0000000000') THEN 1 ELSE 0 END) AS typed_in
FROM DRV_MST;
