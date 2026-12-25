Teen dost `A`, `B` aur `C` ek purane bazaar me khade hain jo `R` rows aur `C` columns ka grid hai. Unhe ek cell me milna hai. Har cell inme se ek hai:

- `.` khuli sadak,
- `#` dukaan, isme koi nahi ja sakta,
- `-` patli gali,
- `A`, `B`, `C` wo cell jahan se wo dost shuru karta hai (khuli sadak).

Ek step cell se uske side padosi (upar, neeche, baayein ya daayein) tak jaata hai. Dost `A` ek minute me `speed[0]` tak steps le sakta hai, `B` `speed[1]` tak aur `C` `speed[2]` tak. Jiski speed `1` hai wo paidal chalta hai aur patli gali use kar sakta hai. Jiski speed **2 ya usse zyada** hai wo cycle par hai aur **kabhi bhi `-` cell me nahi ja sakta**. Dost ek doosre ke paas se nikal sakte hain aur ruk sakte hain.

Jis dost ko `d` steps chahiye wo `ceil(d / speed)` minute baad pahunchta hai. Milna tab hota hai jab teeno me se aakhri pahunch jaaye.

**Sabse kam milne ke time wali cell batao.** Agar kai cells barabar hon to teeno ke steps ka total sabse kam wali lo; phir bhi barabar ho to sabse chhoti row, phir sabse chhota column. Rows aur columns 1 se gine jaate hain. Agar koi cell aisi nahi jahan teeno pahunch sakein to jawab `-1` hai.

Function `meetSpot(grid, speed)` likho (Python aur C me: `meet_spot`).
