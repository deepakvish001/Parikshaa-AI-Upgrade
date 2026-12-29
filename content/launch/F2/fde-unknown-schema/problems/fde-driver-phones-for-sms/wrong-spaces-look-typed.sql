SELECT COUNT(*) AS drivers,
       COUNT(CASE WHEN phn IS NULL THEN 1 END) AS no_value,
       COUNT(CASE WHEN phn = '' THEN 1 END) AS empty_text,
       COUNT(CASE WHEN phn = '0000000000' THEN 1 END) AS form_default,
       COUNT(CASE WHEN phn NOT IN ('', '0000000000') THEN 1 END) AS typed_in
FROM DRV_MST;
