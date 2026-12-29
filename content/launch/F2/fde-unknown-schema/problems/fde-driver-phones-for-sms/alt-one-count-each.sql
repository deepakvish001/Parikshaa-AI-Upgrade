SELECT (SELECT COUNT(*) FROM DRV_MST) AS drivers,
       (SELECT COUNT(*) FROM DRV_MST WHERE phn IS NULL) AS no_value,
       (SELECT COUNT(*) FROM DRV_MST WHERE TRIM(phn) = '') AS empty_text,
       (SELECT COUNT(*) FROM DRV_MST WHERE TRIM(phn) = '0000000000') AS form_default,
       (SELECT COUNT(*) FROM DRV_MST
        WHERE TRIM(phn) <> '' AND TRIM(phn) <> '0000000000') AS typed_in;
