The post office prints a slip for every parcel, and the printer wants each character in its place.

**Write `static String slip(String name, String city, int grams)`.** For `name` = `Asha`, `city` = `Agra`, `grams` = `250` it returns these `9` lines, and **every line, also the last one, ends with a newline**:

```
"SPEED" POST
  To:   Asha      |
  City: Agra

  Weight: 00250 g
  Charge: Rs 27.50
  Sign:    
Keep this slip safe till the parcel is delivered.
---
```

- The name is at the left in a column `10` wide, cut after `10` letters, then `|`. The city is written as it is.
- The fourth line is empty.
- The weight is `5` wide with leading zeros.
- The charge in paise is `2000 + 3 * grams`; print it in rupees with `2` decimals.
- The line `Sign:` ends with exactly `4` spaces.

The program prints the number of lines of your text, its length, then the text with every space shown as `.`, and then `END`.
