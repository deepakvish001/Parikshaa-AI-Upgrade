**`team_report(df, m)` likho.** `df` me match me chune har player ki ek row hai: `team`, `player`, `runs`. Columns `team`, `picked`, `batted`, `total` wala DataFrame return karo:

- `picked`: team ki rows ki ginti,
- `batted`: uski wo rows jinme `runs` hai,
- `total`: un runs ka sum (koi nahi to `0`).

Guest player ka `team` missing hota hai; bina team wali saari rows ka ek group `NOTEAM` naam se banta hai. Batting na aaye to `runs` missing hota hai; `0` score asli innings hai.

Sirf wo groups rakho jinka `batted` kam se kam `m` ho. Order `total` se, bada pehle; barabar par team name badhte order me.
