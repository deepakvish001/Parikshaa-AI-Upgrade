Ek cricket league match mein chune gaye har player ki ek row rakhti hai, columns `team`, `player` aur `runs`.

- Guest player ka `team` missing hota hai.
- Jab player ki batting nahi aayi, tab `runs` missing hota hai. `0` score bhi asli innings hai.

**`team_report(df, m)` likho.** Columns `team`, `picked`, `batted`, `total` wala DataFrame return karo:

- `picked`: team ki rows ki ginti,
- `batted`: uski wo rows jinme `runs` hai,
- `total`: un runs ka sum (koi nahi to `0`).

Bina team wali saari rows ka ek group banta hai, naam `NOTEAM`. Sirf wo groups rakho jinka `batted` kam se kam `m` ho. Order `total` se, bada pehle; barabar total par team name badhte order mein.
