Teen dost `A`, `B` aur `C`, `R` rows aur `C` columns ke grid par hain aur ek cell me milna chahte hain. **Sabse kam milne ke time wali cell batao.**

Cells: `.` khuli sadak, `#` dukaan (koi nahi ja sakta), `-` patli gali, aur `A`, `B`, `C` shuru ki jagah (khuli sadak).

- Ek step side padosi (upar, neeche, baayein ya daayein) tak jaata hai.
- `A` ek minute me `speed[0]` tak steps le sakta hai, `B` `speed[1]` tak aur `C` `speed[2]` tak.
- Speed `1` wala paidal hai aur patli gali use kar sakta hai. Speed **2 ya zyada** wala cycle par hai aur **kabhi `-` cell me nahi ja sakta**.
- Dost ek doosre ke paas se nikal sakte hain aur ruk sakte hain.
- `d` steps wala dost `ceil(d / speed)` minute me pahunchta hai. Milna tab hota hai jab aakhri dost pahunche.
- Tie: teeno ke total steps sabse kam, phir sabse chhoti row, phir sabse chhota column (1 se numbered).

Koi cell aisi nahi jahan teeno pahunchein to jawab `-1` hai.

Function `meetSpot(grid, speed)` likho (Python aur C me: `meet_spot`).
