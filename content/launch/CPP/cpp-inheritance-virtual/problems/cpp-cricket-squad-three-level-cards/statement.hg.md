Cricket coach har player ka ek card rakhta hai. Squad sabko `Player` pointers mein rakhti hai.

**`Player`, `Bowler` (`Player` ka child) aur `AllRounder` (`Bowler` ka child) likho.** Har ek player ki `id` leta hai.

- `play(runs, wickets)` `points <p>` print karta hai aur card ke total mein `p` jodta hai. `Player` ko `runs` milte hain. `Bowler` ko `Player` points plus har wicket ke `25`. `AllRounder` ko `Bowler` points, plus `15` agar `runs >= 30` aur `wickets >= 2`.
- Uske baad, agar `p >= 50`, card `<id> fifty` print karta hai. `AllRounder` bhi karta hai, aur phir `<id> both ways`.
- `role()` `bat`, `bowl`, ya all-rounder ke liye `all+` ke baad `Bowler` wala role deta hai. `score()` total deta hai.
- `Player` ka constructor global `cards` mein `1` jodta hai, aur destructor use wapas leta hai aur `Player leaves <id> <total>` print karta hai. Baaki do ke destructors `Bowler leaves <id>` aur `AllRounder leaves <id>` print karte hain.

`Player` ka destructor virtual hona chahiye. Baaki likha hua hai.
