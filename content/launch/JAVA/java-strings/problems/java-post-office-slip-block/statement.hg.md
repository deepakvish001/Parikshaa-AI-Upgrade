Post office har parcel ke liye ek slip chhapta hai, aur printer ko har character apni jagah chahiye.

**`static String slip(String name, String city, int grams)` likho.** `name` = `Asha`, `city` = `Agra`, `grams` = `250` ke liye ye `9` lines lautata hai, aur **har line, aakhri bhi, newline par khatam hoti hai**:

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

- Naam `10` chaude column mein baayein, `10` letters ke baad kata hua, phir `|`. City jaisi hai waisi.
- Chauthi line khaali hai.
- Weight `5` chauda, aage zeros ke saath.
- Charge paise mein `2000 + 3 * grams` hai; rupees mein `2` decimals ke saath chhapo.
- `Sign:` wali line theek `4` spaces par khatam hoti hai.

Program tumhare text ki lines ki ginti, uski length, phir har space ko `.` dikhate hue text, aur phir `END` print karta hai.
