`n` monitors baari baari duty dete hain: `1`, phir `2`, ..., phir `n`, phir se `1`. Din `1, 2, 3, ...` hain, aur din `1` ka weekday `w` hai (Monday `1`, Tuesday `2`, ..., Sunday `7`).

**Har poochhe gaye din ke liye duty wala monitor batao, ya `0` agar wo din Sunday hai.**

- Weekdays har 7 din me repeat hote hain.
- Sunday ko kisi ki duty nahi, aur baari aage **nahi** badhti.
- Baaki har din working day hai, theek ek monitor. Pehle working day par monitor `1`.

Function `dutyStudents(n, w, days)` likho (Python aur C me: `duty_students`) jo har poochhe din ke liye ek number lautaye.
